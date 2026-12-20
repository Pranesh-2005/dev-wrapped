#!/usr/bin/env node
// Pulls your year from GitHub / Vercel / Hugging Face / Cloudflare into data.json.
// Every provider is optional: missing token/user -> that chapter is skipped.
//   GITHUB_TOKEN (or `gh auth token`), GITHUB_USER (defaults to token owner)
//   VERCEL_TOKEN, VERCEL_TEAM_ID (optional)
//   HF_USER (comma-separate several accounts), HF_TOKEN (optional, for private repos)
//   extra.json (optional, manual sources): { requests: [{ name, platform, url?, requests, estimated?, users?, usersLabel?, note? }] }
//   CLOUDFLARE_API_TOKEN
//   PYPI_USER (username as shown on pypi.org) and/or PYPI_PACKAGES (comma list)
//   EXCLUDE_REPOS, EXCLUDE_LANGS (comma lists, case-insensitive; repo names with or without owner)
//   YEAR (defaults to the current year; in January it finishes the previous year)
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';

// tiny .env loader (no dep)
if (existsSync('.env')) for (const l of readFileSync('.env', 'utf8').split(/\r?\n/)) {
  const m = l.match(/^\s*([\w.]+)\s*=\s*(.*)\s*$/);
  const v = m?.[2].replace(/(^|\s+)#.*$/, '').replace(/^['"]|['"]$/g, '');
  if (v && !process.env[m[1]]) process.env[m[1]] = v;
}

const env = process.env;
const NOW = new Date();
const YEAR = Number(env.YEAR) || (NOW.getUTCMonth() === 0 ? NOW.getUTCFullYear() - 1 : NOW.getUTCFullYear()); // January runs finish last year
const FROM = new Date(Date.UTC(YEAR, 0, 1));
const TO = new Date(Date.UTC(YEAR, 11, 31, 23, 59, 59));
const inYear = (d) => { const t = new Date(d); return t >= FROM && t <= TO; };
const log = (...a) => console.log('·', ...a);
const skip = (...a) => (log(...a), null); // not configured: null (keeps nothing). Real failures throw -> undefined -> previous values kept
const list = (v) => (v || '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean);
let prevRaw; // last data.json for the same year (used to keep values a flaky API couldn't refresh)
try { const j = JSON.parse(readFileSync('data.json', 'utf8')); if (j.year === YEAR) prevRaw = j; } catch {}

async function get(url, headers = {}, body) {
  const r = await fetch(url, { method: body ? 'POST' : 'GET', headers: { 'user-agent': 'dev-wrapped', ...headers, ...(body && { 'content-type': 'application/json' }) }, body: body && JSON.stringify(body) });
  if (!r.ok) throw Object.assign(new Error(`${r.status} ${url}: ${(await r.text()).slice(0, 200)}`), { status: r.status, retryAfter: +r.headers.get('retry-after') || 0 });
  return r.json();
}

// ---------- GitHub ----------
async function github() {
  let token = env.GITHUB_TOKEN;
  if (!token) try { token = execSync('gh auth token', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch {}
  if (!token) return skip('github: no token, skipped');
  const gql = async (query, variables) => {
    const j = await get('https://api.github.com/graphql', { authorization: `bearer ${token}` }, { query, variables });
    if (j.errors) throw new Error(JSON.stringify(j.errors));
    return j.data;
  };
  const login = env.GITHUB_USER || (await gql('{viewer{login}}')).viewer.login;
  const { user: u } = await gql(`query($login:String!,$from:DateTime!,$to:DateTime!){
    user(login:$login){ login name avatarUrl createdAt followers{totalCount}
      contributionsCollection(from:$from,to:$to){
        totalCommitContributions totalPullRequestContributions totalIssueContributions
        totalPullRequestReviewContributions totalRepositoriesWithContributedCommits restrictedContributionsCount
        contributionCalendar{ totalContributions weeks{ contributionDays{ date contributionCount } } }
        commitContributionsByRepository(maxRepositories:8){ repository{ nameWithOwner description stargazerCount url primaryLanguage{name color} } contributions{totalCount} }
      } } }`, { login, from: FROM.toISOString(), to: TO.toISOString() });
  const c = u.contributionsCollection;

  // owned repos for languages / stars / new repos
  const repos = [];
  for (let after = null; ;) {
    const d = await gql(`query($login:String!,$after:String){ user(login:$login){ repositories(first:100,after:$after,ownerAffiliations:OWNER,isFork:false,orderBy:{field:PUSHED_AT,direction:DESC}){
      pageInfo{hasNextPage endCursor} nodes{ name createdAt pushedAt stargazerCount forkCount languages(first:6,orderBy:{field:SIZE,direction:DESC}){ edges{ size node{name color} } } } } } }`, { login, after });
    const p = d.user.repositories;
    repos.push(...p.nodes);
    if (!p.pageInfo.hasNextPage || !inYear(p.nodes.at(-1).pushedAt)) break; // sorted by push: stop once we leave the year
    after = p.pageInfo.endCursor;
  }
  const active = repos.filter((r) => inYear(r.pushedAt));
  const langs = {};
  for (const r of active) for (const e of r.languages.edges) (langs[e.node.name] ??= { name: e.node.name, color: e.node.color, size: 0 }).size += e.size;
  const exLangs = list(env.EXCLUDE_LANGS), exRepos = list(env.EXCLUDE_REPOS);
  for (const k of Object.keys(langs)) if (exLangs.includes(k.toLowerCase())) delete langs[k];
  const langTotal = Object.values(langs).reduce((s, l) => s + l.size, 0) || 1; // percentages are over what remains

  const days = c.contributionCalendar.weeks.flatMap((w) => w.contributionDays).map((d) => ({ date: d.date, count: d.contributionCount }));
  let longest = 0, run = 0, best = days[0];
  const weekdays = Array(7).fill(0);
  for (const d of days) {
    run = d.count ? run + 1 : 0;
    longest = Math.max(longest, run);
    if (d.count > best.count) best = d;
    weekdays[new Date(d.date + 'T00:00:00Z').getUTCDay()] += d.count;
  }
  const newRepos = repos.filter((r) => inYear(r.createdAt));
  log(`github: ${login} · ${c.contributionCalendar.totalContributions} contributions`);
  return {
    login: u.login, name: u.name, avatar: u.avatarUrl, followers: u.followers.totalCount,
    total: c.contributionCalendar.totalContributions,
    commits: c.totalCommitContributions, prs: c.totalPullRequestContributions, issues: c.totalIssueContributions,
    reviews: c.totalPullRequestReviewContributions, private: c.restrictedContributionsCount,
    reposContributed: c.totalRepositoriesWithContributedCommits,
    days, longestStreak: longest, bestDay: best, weekdays,
    activeDays: days.filter((d) => d.count).length,
    topRepos: c.commitContributionsByRepository.filter((x) => { const n = x.repository.nameWithOwner.toLowerCase(); return !exRepos.includes(n) && !exRepos.includes(n.split('/')[1]); }).map((x) => ({
      name: x.repository.nameWithOwner, url: x.repository.url, description: x.repository.description,
      stars: x.repository.stargazerCount, lang: x.repository.primaryLanguage, commits: x.contributions.totalCount })),
    languages: Object.values(langs).sort((a, b) => b.size - a.size).slice(0, 6).map((l) => ({ ...l, pct: +(100 * l.size / langTotal).toFixed(1) })),
    newRepos: newRepos.length,
    starsOnNewRepos: newRepos.reduce((s, r) => s + r.stargazerCount, 0),
    totalStars: repos.reduce((s, r) => s + r.stargazerCount, 0),
  };
}

// ---------- Vercel ----------
async function vercel() {
  const split = (v) => (v || '').split(',').map((x) => x.trim()).filter(Boolean);
  const tokens = split(env.VERCEL_TOKEN);
  if (!tokens.length) return skip('vercel: no VERCEL_TOKEN, skipped');
  const deps = new Map(), projects = new Map(), users = new Set(), seenUsage = new Set(), byProj = new Map();
  let scopes = 0, reqTotal = 0, fnTotal = 0;
  const monthly = Array(12).fill(0), byAcct = new Map();
  const page = async (url, key, h) => { // capped, and stops if the cursor doesn't advance
    const out = [];
    for (let next = '', n = 0; n < 50; n++) {
      const u = new URL(url);
      if (next) u.searchParams.set('until', next); // cursor replaces the upper bound; `since` stays
      const j = await get(u.href, h);
      out.push(...j[key]);
      if (!j.pagination?.next || j[key].length < 100 || j.pagination.next === next) break;
      next = j.pagination.next;
    }
    return out;
  };
  for (const [t, token] of tokens.entries()) {
    const h = { authorization: `Bearer ${token}` };
    const me = await get('https://api.vercel.com/v2/user', h).then((j) => j.user).catch(() => null);
    const uid = me?.id ?? `token${t}`;
    let ids = split(env.VERCEL_TEAM_ID); // set -> only these teams; unset -> personal scope + every team found
    if (!ids.length) ids = await get('https://api.vercel.com/v2/teams?limit=100', h).then((j) => ['', ...j.teams.map((x) => x.id)]).catch((e) => (log(`vercel token ${t + 1}: teams failed: ${e.message}`), ['']));
    for (const id of ids) {
      const q = id ? `&teamId=${id}` : '', before = deps.size + projects.size;
      let any = false, scopeProjects = [];
      try {
        const d = await page(`https://api.vercel.com/v6/deployments?limit=100&since=${FROM.getTime()}&until=${TO.getTime()}${q}`, 'deployments', h);
        d.forEach((x) => deps.set(x.uid, x)); any ||= d.length > 0;
      } catch (e) { log(`vercel token ${t + 1} scope ${id || 'personal'} deployments: ${e.message}`); }
      try {
        const p = scopeProjects = await page(`https://api.vercel.com/v9/projects?limit=100${q}`, 'projects', h);
        p.forEach((x) => projects.set(x.id, x)); any ||= p.length > 0;
      } catch (e) { log(`vercel token ${t + 1} scope ${id || 'personal'} projects: ${e.message}`); }
      const fresh = !seenUsage.has(id || 'personal:' + uid) && seenUsage.add(id || 'personal:' + uid);
      const win = `from=${FROM.toISOString()}&to=${new Date(Math.min(Date.now(), TO.getTime())).toISOString()}`;
      if (fresh) try { // requests served (hit + miss) per month; never fatal
        const u = await get(`https://api.vercel.com/v2/usage?type=requests&${win}${q}`, h);
        for (const r of u.data ?? []) {
          const n = (r.request_hit_count || 0) + (r.request_miss_count || 0), m = +String(r.date).slice(5, 7) - 1;
          if (!(m >= 0 && m < 12)) continue;
          monthly[m] += n; reqTotal += n; fnTotal += r.function_invocation_successful_count || 0;
          const a = byAcct.get(uid) ?? { name: me?.username ?? `account ${t + 1}`, requests: 0 };
          a.requests += n; byAcct.set(uid, a);
        }
      } catch (e) { log(`vercel token ${t + 1} scope ${id || 'personal'} usage: ${e.message}`); }
      if (fresh) { // per-project requests, 4 at a time; failures are skipped
        const todo = [...scopeProjects]; let failed = 0;
        const usage = (url) => get(url, h).catch(async (e) => { // one retry on 429, honouring retry-after (max 10s)
          if (e.status !== 429) throw e;
          await new Promise((r) => setTimeout(r, Math.min(e.retryAfter || 2, 10) * 1000));
          return get(url, h);
        });
        await Promise.all(Array.from({ length: 4 }, async () => {
          for (let p; (p = todo.pop());) try {
            const u = await usage(`https://api.vercel.com/v2/usage?type=requests&${win}&projectId=${encodeURIComponent(p.id)}${q}`);
            const n = (u.data ?? []).reduce((s, r) => s + (r.request_hit_count || 0) + (r.request_miss_count || 0), 0);
            if (n > 0) { const al = p.targets?.production?.alias || [], dom = al.find((a) => a.endsWith('.vercel.app')) || al[0];
            const e = byProj.get(p.name) ?? { name: p.name, requests: 0, instances: 0 }; e.url ??= dom && `https://${dom}`; e.requests += n; e.instances++; byProj.set(p.name, e); }
          } catch { failed++; }
        }));
        if (failed) log(`vercel token ${t + 1} scope ${id || 'personal'}: ${failed}/${scopeProjects.length} project usage calls failed`);
      }
      if (deps.size + projects.size > before) scopes++;
      if (any) users.add(uid);
    }
  }
  const accounts = users.size;
  if (!scopes) return log('vercel: nothing fetched, skipped');
  const D = [...deps.values()], P = [...projects.values()];
  const byProject = {}, frameworks = {};
  for (const d of D) byProject[d.name] = (byProject[d.name] || 0) + 1;
  for (const p of P) if (p.framework) frameworks[p.framework] = (frameworks[p.framework] || 0) + 1;
  const ready = D.filter((d) => (d.state || d.readyState) === 'READY').length;
  const prod = D.filter((d) => d.target === 'production').length;
  log(`vercel: ${D.length} deployments, ${P.length} projects, ${scopes} scopes`);
  return {
    deployments: D.length, production: prod, successRate: D.length ? Math.round(100 * ready / D.length) : 0,
    projects: P.length, newProjects: P.filter((p) => inYear(p.createdAt)).length, accounts, scopes,
    topProjects: Object.entries(byProject).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, count]) => ({ name, count })),
    frameworks: Object.entries(frameworks).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([name, count]) => ({ name, count })),
    ...((reqTotal || fnTotal) && { requests: reqTotal, requestsMonthly: monthly, functionInvocations: fnTotal, requestsByAccount: [...byAcct.values()].sort((a, b) => b.requests - a.requests) }),
    ...(byProj.size && { topProjectsByRequests: [...byProj.values()].sort((a, b) => b.requests - a.requests).slice(0, 10).map(({ instances, ...p }) => (instances > 1 ? { ...p, instances } : p)) }),
  };
}

// ---------- Hugging Face ----------
async function huggingface() {
  const users = (env.HF_USER || '').split(',').map((x) => x.trim()).filter(Boolean); // one or more accounts
  if (!users.length) return skip('huggingface: no HF_USER, skipped');
  const h = env.HF_TOKEN ? { authorization: `Bearer ${env.HF_TOKEN}` } : {};
  let fails = 0;
  const kind = (k, u) => get(`https://huggingface.co/api/${k}?author=${encodeURIComponent(u)}&limit=1000&full=true`, h).catch(() => (fails++, []));
  const seen = new Map(), accounts = [];
  const n = { model: 0, dataset: 0, space: 0 };
  for (const u of users) {
    const lists = await Promise.all(['models', 'datasets', 'spaces'].map((k) => kind(k, u)));
    let any = false;
    ['model', 'dataset', 'space'].forEach((k, i) => lists[i].forEach((x) => {
      const key = `${k}:${x.id}`;
      if (!seen.has(key)) { seen.set(key, { ...x, kind: k }); n[k]++; }
      any = true;
    }));
    if (any) accounts.push(u); else log(`huggingface: ${u} returned nothing`);
  }
  if (fails === users.length * 3) throw new Error('every Hugging Face request failed');
  const all = [...seen.values()];
  const fresh = all.filter((x) => inYear(x.createdAt));
  const sum = (a, k) => a.reduce((s, x) => s + (x[k] || 0), 0);
  log(`huggingface: ${all.length} repos (${fresh.length} new) across ${accounts.length} accounts`);
  return {
    user: users[0], accounts,
    models: n.model, datasets: n.dataset, spaces: n.space,
    created: fresh.length, likes: sum(all, 'likes'), downloads: sum(all, 'downloads'),
    top: all.filter((x) => !x.private).sort((a, b) => (b.likes || 0) - (a.likes || 0) || (b.downloads || 0) - (a.downloads || 0)).slice(0, 4)
      .map((x) => ({ id: x.id, kind: x.kind, likes: x.likes || 0, downloads: x.downloads || 0, sdk: x.sdk || x.pipeline_tag || null })),
  };
}

// ---------- Cloudflare ----------
async function cloudflare() {
  if (!env.CLOUDFLARE_API_TOKEN) return skip('cloudflare: no CLOUDFLARE_API_TOKEN, skipped');
  const h = { authorization: `Bearer ${env.CLOUDFLARE_API_TOKEN}` };
  const cf = (p) => get(`https://api.cloudflare.com/client/v4${p}`, h).then((j) => j.result ?? []).catch(() => []);
  const accounts = await get('https://api.cloudflare.com/client/v4/accounts', h).then((j) => j.result ?? []); // throws on auth/outage so old data is kept
  const out = { workers: 0, pages: 0, zones: (await cf('/zones?per_page=50')).length, r2: 0, d1: 0, kv: 0, deploys: 0, newWorkers: 0, top: [] };
  for (const a of accounts) {
    const [w, p, r2, d1, kv] = await Promise.all([
      cf(`/accounts/${a.id}/workers/scripts`), cf(`/accounts/${a.id}/pages/projects`),
      cf(`/accounts/${a.id}/r2/buckets`), cf(`/accounts/${a.id}/d1/database`), cf(`/accounts/${a.id}/storage/kv/namespaces?per_page=100`)]);
    out.workers += w.length; out.newWorkers += w.filter((s) => inYear(s.created_on)).length;
    out.pages += p.length; out.r2 += (r2.buckets || r2).length || 0; out.d1 += d1.length; out.kv += kv.length;
    out.top.push(...w.filter((s) => inYear(s.modified_on)).map((s) => ({ name: s.id, kind: 'worker' })),
      ...p.filter((s) => inYear(s.latest_deployment?.created_on)).map((s) => ({ name: s.name, kind: 'pages' })));
  }
  out.top = out.top.slice(0, 5);
  // Workers analytics: last 90 days in 30-day chunks (free plan rejects older data); never fatal
  const reqs = {};
  try {
    const day = (t) => new Date(t).toISOString().slice(0, 10), DAY = 864e5, now = Date.now();
    const q = 'query($a:String!,$s:Date!,$e:Date!){viewer{accounts(filter:{accountTag:$a}){workersInvocationsAdaptive(limit:10000,filter:{date_geq:$s,date_leq:$e}){sum{requests}dimensions{scriptName}}}}}';
    for (const a of accounts) for (let i = 0; i < 3; i++) {
      const variables = { a: a.id, s: day(now - ((i + 1) * 30 - 1) * DAY), e: day(now - i * 30 * DAY) };
      const j = await get('https://api.cloudflare.com/client/v4/graphql', h, { query: q, variables }).catch(() => null);
      if (!j || j.errors) continue; // skip a chunk that errors
      for (const r of j.data?.viewer?.accounts?.[0]?.workersInvocationsAdaptive ?? []) reqs[r.dimensions.scriptName] = (reqs[r.dimensions.scriptName] || 0) + r.sum.requests;
    }
  } catch (e) { console.error('cloudflare analytics:', e.message); }
  out.requests90d = Object.values(reqs).reduce((s, n) => s + n, 0);
  out.topWorkers = Object.entries(reqs).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, requests]) => ({ name, requests }));
  log(`cloudflare: ${out.workers} workers, ${out.pages} pages`);
  return out;
}

// ---------- PyPI ----------
async function pypi() {
  const norm = (x) => x.trim().toLowerCase().replace(/[-_.]+/g, '-');
  const names = new Set((env.PYPI_PACKAGES || '').split(',').filter((x) => x.trim()).map(norm));
  if (env.PYPI_USER) { // the profile page sits behind a bot challenge, so ask the XML-RPC API instead
    const user = env.PYPI_USER.trim().replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const xml = await fetch('https://pypi.org/pypi', { method: 'POST', headers: { 'content-type': 'text/xml', 'user-agent': 'dev-wrapped' },
      body: `<?xml version="1.0"?><methodCall><methodName>user_packages</methodName><params><param><value><string>${user}</string></value></param></params></methodCall>` })
      .then((r) => (r.ok ? r.text() : '')).catch(() => '');
    for (const m of xml.matchAll(/<string>(?:Owner|Maintainer)<\/string><\/value>\s*<value><string>([^<]+)<\/string>/g)) names.add(norm(m[1]));
    if (!names.size) log(`pypi: no packages found for ${env.PYPI_USER} (use the username exactly as shown on pypi.org, or set PYPI_PACKAGES)`);
  }
  if (!names.size) return skip('pypi: no PYPI_USER / PYPI_PACKAGES, skipped');
  const y = String(YEAR), sleep = (ms) => new Promise((r) => setTimeout(r, ms)), pkgs = [];
  for (const name of names) {
    try {
      const j = await get(`https://pypi.org/pypi/${encodeURIComponent(name)}/json`);
      const ups = Object.values(j.releases || {}).map((files) => files.map((x) => x.upload_time_iso_8601).filter(Boolean).sort()[0]).filter(Boolean).sort(); // earliest file per release
      const p = { name: j.info?.name || name, releases: ups.filter((t) => t.startsWith(y)).length, first: ups[0]?.slice(0, 10) || null,
        downloads: 0, lastMonth: 0, summary: j.info?.summary || '', url: j.info?.package_url || `https://pypi.org/project/${name}/` };
      const old = prevRaw?.pypi?.top?.find((x) => x.name === p.name);
      p.downloads = old?.downloads ?? 0; p.lastMonth = old?.lastMonth ?? 0; // fallback if pypistats fails
      const stats = `https://pypistats.org/api/packages/${encodeURIComponent(name)}`;
      await sleep(400); // pypistats rate limits
      try { p.downloads = (await get(`${stats}/overall?mirrors=false`)).data.filter((r) => r.category !== 'with_mirrors' && String(r.date).startsWith(y)).reduce((s, r) => s + r.downloads, 0); } catch (e) { log(`pypi ${name} downloads: ${e.message}`); }
      await sleep(400);
      try { p.lastMonth = (await get(`${stats}/recent`)).data.last_month || 0; } catch (e) { log(`pypi ${name} recent: ${e.message}`); }
      pkgs.push(p);
    } catch (e) { log(`pypi ${name}: ${e.message}`); }
  }
  if (!pkgs.length) return;
  const sum = (k) => pkgs.reduce((s, p) => s + p[k], 0);
  log(`pypi: ${pkgs.length} packages, ${sum('releases')} releases`);
  return {
    user: env.PYPI_USER?.trim() || undefined, packages: pkgs.length, newPackages: pkgs.filter((p) => p.first?.startsWith(y)).length, releases: sum('releases'),
    downloads: sum('downloads'), downloadsWindowDays: 180, lastMonth: sum('lastMonth'), // pypistats keeps ~180 days
    top: pkgs.sort((a, b) => b.downloads - a.downloads).slice(0, 6),
  };
}

const safe = (fn) => fn().catch((e) => (console.error(`✗ ${fn.name}:`, e.message), undefined));
const [gh, vc, hf, cfl, pp] = await Promise.all([safe(github), safe(vercel), safe(huggingface), safe(cloudflare), safe(pypi)]);
const owner = env.GITHUB_USER || gh?.login;
const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
// previous values are only reused for the same year and the same owner (a fork must not inherit the author's data)
const prev = prevRaw && (!owner || (prevRaw.owner && same(prevRaw.owner, owner))) ? prevRaw : undefined;
if (vc && prev?.vercel) for (const k of ['requests', 'requestsMonthly', 'functionInvocations', 'requestsByAccount', 'topProjectsByRequests']) {
  if (vc[k] === undefined && prev.vercel[k] !== undefined) { vc[k] = prev.vercel[k]; log(`kept previous vercel.${k}`); }
}
const keep = (k, v) => (v !== undefined ? v : prev?.[k] !== undefined ? (log(`kept previous ${k}`), prev[k]) : undefined);
// manual sources: ./extra.json is an array, { requests: [...] } or { owner?, items: [...] }; ignored when its owner differs
let extra;
if (existsSync('extra.json')) try {
  const x = JSON.parse(readFileSync('extra.json', 'utf8')), items = Array.isArray(x) ? x : x.items ?? x.requests ?? [];
  if (!Array.isArray(x) && x.owner && owner && !same(x.owner, owner)) log('extra.json belongs to another owner, ignored');
  else extra = { requests: items };
} catch (e) { log('extra.json: bad JSON, skipped'); }
const data = { year: YEAR, generatedAt: new Date().toISOString(), owner: owner || prev?.owner, github: keep('github', gh), vercel: keep('vercel', vc), huggingface: keep('huggingface', hf), cloudflare: keep('cloudflare', cfl), pypi: keep('pypi', pp), extra };
writeFileSync('data.json', JSON.stringify(data));
console.log(`✓ data.json written for ${YEAR}`);
