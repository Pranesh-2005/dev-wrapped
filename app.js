import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const REPO = 'https://github.com/Pranesh-2005/dev-wrapped';
const DEPLOY = `https://vercel.com/new/clone?repository-url=${encodeURIComponent(REPO)}`;
// Simple Icons (CC0), 24x24 single-path glyphs
const ICONS = {"github":"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12","vercel":"M24 22.525H0l12-21.05 12 21.05z","huggingface":"M1.4446 11.5059c0 1.1021.1673 2.1585.4847 3.1563-.0378-.0028-.0691-.0058-.1058-.0058-.4209 0-.8015.16-1.0704.4512-.3454.3737-.4984.8335-.4316 1.293a1.576 1.576 0 0 0 .2148.5978c-.2319.1864-.4018.4456-.4844.7578-.0646.2448-.131.7543.2149 1.2794a1.4552 1.4552 0 0 0-.0625.1055c-.208.3923-.2207.8372-.0371 1.25.2783.6258.9696 1.1175 2.3126 1.6467.8356.3292 1.5988.5411 1.6056.543 1.1046.2847 2.104.4277 2.969.4277 1.4173 0 2.4754-.3849 3.1525-1.1446 1.538.2651 2.791.1403 3.592.006.6773.7555 1.7332 1.1387 3.1467 1.1387.8649 0 1.8643-.143 2.969-.4278.0068-.0019.77-.2138 1.6056-.543 1.343-.5292 2.0343-1.0208 2.3126-1.6466.1836-.4129.171-.8577-.037-1.25a1.4685 1.4685 0 0 0-.0626-.1056c.346-.525.2795-1.0346.2149-1.2793-.0826-.3122-.2525-.5714-.4844-.7579.11-.1816.1831-.3788.2148-.5977.0669-.4595-.0862-.9193-.4316-1.293-.2688-.2913-.6495-.4513-1.0704-.4513-.0209 0-.0376.0008-.0588.0018.3162-.9966.4846-2.0518.4846-3.1523 0-5.807-4.7362-10.5144-10.5789-10.5144-5.8426 0-10.5788 4.7073-10.5788 10.5144Zm10.5788-9.4831c5.2727 0 9.5476 4.246 9.5476 9.483a9.4201 9.4201 0 0 1-.2696 2.2365c-.0039-.0047-.0079-.011-.0117-.0156-.274-.3255-.6679-.5059-1.1075-.5059-.352 0-.714.1155-1.0763.3438-.2403.1517-.5058.422-.7793.7598-.2534-.3492-.608-.5832-1.0137-.6465a1.5174 1.5174 0 0 0-.2344-.0176c-.9263 0-1.4828.7993-1.6935 1.5177-.1046.2426-.6065 1.3482-1.3614 2.0978-1.1681 1.1601-1.4458 2.3534-.8396 3.6382-.843.1029-1.5836.0927-2.365-.006.5906-1.212.3626-2.4388-.8426-3.6322-.755-.7496-1.2568-1.8552-1.3614-2.0978-.2107-.7184-.7673-1.5177-1.6935-1.5177-.078 0-.1568.0054-.2344.0176-.4057.0633-.7604.2973-1.0137.6465-.2735-.3379-.539-.6081-.7794-.7598-.3622-.2283-.7243-.3438-1.0762-.3438-.4266 0-.8094.171-1.0821.4786a9.4208 9.4208 0 0 1-.2598-2.1936c0-5.237 4.2749-9.483 9.5475-9.483zM8.6443 7.0036c-.4838.0043-.9503.2667-1.1934.7227-.3536.6633-.1006 1.4873.5645 1.84.351.1862.4883-.5261.836-.6485.3107-.1095.841.399 1.0078.086.3536-.6634.1025-1.4874-.5625-1.84a1.3659 1.3659 0 0 0-.6524-.1602Zm6.8403 0c-.2199-.002-.4426.05-.6504.1602-.665.3526-.9181 1.1766-.5645 1.84.1669.313.6971-.1955 1.0079-.086.3476.1224.4867.8347.838.6485.6649-.3527.916-1.1767.5624-1.84-.243-.456-.7096-.7184-1.1934-.7227Zm-9.7565 1.418a.8768.8768 0 0 0-.877.877c0 .4846.3925.877.877.877a.8768.8768 0 0 0 .877-.877.8768.8768 0 0 0-.877-.877zm12.6434 0c-.4845 0-.879.3925-.879.877 0 .4846.3945.877.879.877a.8768.8768 0 0 0 .877-.877.8768.8768 0 0 0-.877-.877zM8.7927 11.459c-.179-.003-.2793.1107-.2793.416 0 .8097.3874 2.125 1.4279 2.924.207-.7123 1.3453-1.2832 1.5079-1.2012.2315.1167.2191.4417.6074.7266.3884-.285.374-.6098.6056-.7266.1627-.082 1.3009.4889 1.5079 1.2012 1.0404-.799 1.4278-2.1144 1.4278-2.924 0-1.2212-1.583.6402-3.5413.6485-1.4686-.0061-2.7266-1.0558-3.2639-1.0645zM4.312 14.4768c.5792.365 1.6964 2.2751 2.1056 3.0177.1371.2488.371.3536.582.3536.4188 0 .7465-.4138.0391-.9395-1.0636-.791-.6914-2.0846-.1836-2.1642a.4302.4302 0 0 1 .0664-.004c.4616 0 .666.7892.666.7892s.5959 1.4898 1.6213 2.508c.942.9356 1.062 1.703.4961 2.6661-.0164-.004-.0159.0236-.1484.2149-.1853.2673-.4322.4688-.7188.6152-.5062.2269-1.1397.2696-1.7833.2696-1.037 0-2.1017-.1824-2.6975-.336-.0293-.0075-3.6505-.9567-3.1916-1.8224.0771-.1454.2033-.2031.3633-.2031.6463 0 1.823.9551 2.3283.9551.113 0 .196-.0865.2285-.2031.2249-.8045-3.2787-1.0522-2.9846-2.1642.0519-.1967.193-.2757.3907-.2754.854 0 2.7704 1.4923 3.172 1.4923.0307 0 .0525-.0085.0645-.0274.2012-.3227.1096-.5865-1.3087-1.4395-1.4182-.8533-2.4315-1.329-1.8653-1.9416.0651-.0707.1574-.1015.2695-.1015.8611.0002 2.8948 1.84 2.8948 1.84s.5487.5683.8809.5683c.0762 0 .1416-.0315.1855-.1054.2355-.3946-2.1858-2.2183-2.3224-2.971-.0926-.51.0641-.7676.3555-.7676-.0006.008.1701-.0285.4942.1759zm16.2257.5918c-.1366.7526-2.5579 2.5764-2.3224 2.9709.044.074.1092.1055.1855.1055.3321 0 .881-.5684.881-.5684s2.0336-1.8397 2.8947-1.84c.1121 0 .2044.0308.2695.1016.5662.6125-.447 1.0882-1.8653 1.9415-1.4183.853-1.51 1.1168-1.3087 1.4396.012.0188.0337.0273.0644.0273.4016 0 2.3181-1.4923 3.1721-1.4923.1977-.0002.3388.0787.3907.2754.294 1.112-3.2095 1.3597-2.9846 2.1642.0325.1166.1156.2032.2285.2032.5054 0 1.682-.9552 2.3283-.9552.16 0 .2862.0577.3633.2032.459.8656-3.1623 1.8149-3.1916 1.8224-.5958.1535-1.6605.336-2.6975.336-.6351 0-1.261-.0409-1.7638-.2599-.2949-.1472-.5488-.3516-.7383-.625-.0411-.0682-.1026-.1476-.1426-.205-.5726-.9679-.455-1.7371.4903-2.676 1.0254-1.0182 1.6212-2.508 1.6212-2.508s.2044-.7891.666-.7891a.4318.4318 0 0 1 .0665.0039c.5078.0796.88 1.3732-.1836 2.1642-.7074.5257-.3797.9395.039.9395.211 0 .445-.1047.5821-.3535.4092-.7426 1.5264-2.6527 2.1056-3.0178.5588-.3524.99-.1816.8497.5918z","cloudflare":"M16.5088 16.8447c.1475-.5068.0908-.9707-.1553-1.3154-.2246-.3164-.6045-.499-1.0615-.5205l-8.6592-.1123a.1559.1559 0 0 1-.1333-.0713c-.0283-.042-.0351-.0986-.021-.1553.0278-.084.1123-.1484.2036-.1562l8.7359-.1123c1.0351-.0489 2.1601-.8868 2.5537-1.9136l.499-1.3013c.0215-.0561.0293-.1128.0147-.168-.5625-2.5463-2.835-4.4453-5.5499-4.4453-2.5039 0-4.6284 1.6177-5.3876 3.8614-.4927-.3658-1.1187-.5625-1.794-.499-1.2026.119-2.1665 1.083-2.2861 2.2856-.0283.31-.0069.6128.0635.894C1.5683 13.171 0 14.7754 0 16.752c0 .1748.0142.3515.0352.5273.0141.083.0844.1475.1689.1475h15.9814c.0909 0 .1758-.0645.2032-.1553l.12-.4268zm2.7568-5.5634c-.0771 0-.1611 0-.2383.0112-.0566 0-.1054.0415-.127.0976l-.3378 1.1744c-.1475.5068-.0918.9707.1543 1.3164.2256.3164.6055.498 1.0625.5195l1.8437.1133c.0557 0 .1055.0263.1329.0703.0283.043.0351.1074.0214.1562-.0283.084-.1132.1485-.204.1553l-1.921.1123c-1.041.0488-2.1582.8867-2.5527 1.914l-.1406.3585c-.0283.0713.0215.1416.0986.1416h6.5977c.0771 0 .1474-.0489.169-.126.1122-.4082.1757-.837.1757-1.2803 0-2.6025-2.125-4.727-4.7344-4.727","pypi":"M23.922 13.58v3.912L20.55 18.72l-.078.055.052.037 3.45-1.256.026-.036v-3.997l-.053-.036-.025.092z M23.621 5.618l-3.04 1.107v3.912l3.339-1.215V5.509zM23.92 13.457V9.544l-3.336 1.215v3.913zM20.47 14.71V10.8L17.17 12v3.913zM17.034 19.996v-3.912l-3.313 1.206v3.912zM17.17 16.057v3.868l3.314-1.206V14.85l-3.314 1.206zm2.093 1.882c-.367.134-.663-.074-.663-.463s.296-.814.663-.947c.365-.133.662.075.662.464s-.297.814-.662.946z M13.225 9.315l.365-.132-3.285-1.197-3.323 1.21.102.037 3.184 1.16zM20.507 10.664V6.751L17.17 7.965v3.913zM17.058 11.918V8.005l-3.302 1.202v3.912zM13.643 9.246l-3.336 1.215v3.913l3.336-1.215zM6.907 13.165l3.322 1.209v-3.913L6.907 9.252z M10.34 7.873l3.281 1.193V5.198l-3.28-1.193zM20.507 2.715L17.19 3.922v3.913l3.317-1.207zM16.95 3.903L13.724 2.73l-3.269 1.19 3.225 1.174zM15.365 4.606l-1.624.592v3.868l3.317-1.207V3.991l-1.693.615zm-.391 2.778c-.367.134-.662-.074-.662-.464s.295-.813.662-.946c.366-.133.663.074.663.464s-.297.813-.663.946z M10.229 18.41v-3.914l-3.322-1.209V17.2zM13.678 17.182v-3.913l-3.371 1.227v3.913z M13.756 17.154l3.3-1.2V12.04l-3.3 1.2zM13.678 21.217l-3.371 1.227v-3.912h-.078v3.912l-3.322-1.209v-3.913l-.053-.058-.025-.06-3.336-1.21v-3.948l.034.013 3.287 1.196.015-.078-3.261-1.187 3.26-1.187v-.109L3.876 9.62l-.307-.112 3.26-1.188v.877l.079-.055V6.769l3.257 1.185.058-.061L7.084 6.75l-.102-.037 3.24-1.179v-.083L6.854 6.677v.018l-.025.018v1.523L3.44 9.47v.02l-.025.017v4.007l-3.39 1.233v.019L0 14.784v3.995l.025.037 3.4 1.237.008-.006.007.01 3.4 1.238.008-.006.006.01 3.4 1.237.014-.009.012.01 3.45-1.256.026-.037-.078-.027zM3.493 9.563l3.257 1.185-3.257 1.187V9.562zM3.4 19.96L.078 18.752v-3.913l2.361.86.96.349v3.913zm.015-3.99L.335 14.85l-.182-.066 3.262-1.187v2.374zm3.399 5.231l-3.321-1.209v-3.912l3.321 1.209v3.912zM23.791 5.434l-3.21-1.17v2.338zM20.387 2.643l-3.24-1.18-3.27 1.19 3.247 1.182z"};
const BRAND = { github: '#f0f6fc', vercel: '#ffffff', huggingface: '#ffd21e', cloudflare: '#f38020', pypi: '#6ea8fe' };
const icon = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="${ICONS[n]}"/></svg>`;
const logo = (n) => `<span class="logo" style="color:${BRAND[n]}">${icon(n)}</span>`;
const ACCENT = { github: '#39d353', vercel: '#ededed', huggingface: '#ffcc4d', cloudflare: '#f6821f', requests: '#7dd3fc', projects: '#a78bfa', pypi: '#6ea8fe', finale: '#ededed' };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEK_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmt = (n) => (n >= 999500 ? `${+(n / 1e6).toFixed(n < 1e7 ? 2 : n < 1e8 ? 1 : 0)}M` : n >= 1e5 ? Math.round(n / 1e3) + 'k' : Math.round(n).toLocaleString('en-US'));
const safeUrl = (u) => (/^https:\/\//i.test(u) ? esc(u) : '#');
const day = (d, o = { month: 'long', day: 'numeric' }) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { ...o, timeZone: 'UTC' });
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const num = (n, cls = 'big') => `<div class="${cls}" data-n="${n}">${fmt(n)}</div>`;
const short = (n) => (n >= 1e6 ? `${+(n / 1e6).toFixed(2)}M` : n >= 1e4 ? `${+(n / 1e3).toFixed(1)}k` : Math.round(n).toLocaleString('en-US'));
const rb = (n, list, k) => Math.max(n / Math.max(...list.map((x) => x[k]), 1), 0.06).toFixed(3); // rank bar ratio
const card = (label, n, sub = '', i = 0, extra = '') => `<div class="card r ${extra}" style="--i:${i}"><div class="label mono"><span>${label}</span></div>${num(n)}${sub ? `<p class="sub">${sub}</p>` : ''}</div>`;
// stat cards, zero values hidden; 3/6 -> grid3, else 2 cols (odd count: first card spans so there is no orphan)
const stats = (items, i0 = 2, feat = false) => {
  const a = items.filter((x) => x[1] > 0), n = a.length;
  return !n ? '' : `<div class="${n % 3 ? 'grid4' : 'grid3'}" style="margin:0">${a.map(([l, v], i) => card(l, v, '', i + i0, `${feat && !i ? 'feature' : ''} ${n % 3 && n % 2 && !i ? 'span' : ''}`)).join('')}</div>`;
};

// ---------------- data -> slides ----------------
function build(d) {
  const g = d.github, v = d.vercel, h = d.huggingface, c = d.cloudflare, Y = d.year;
  const S = [];
  const add = (id, name, accent, cam, html, cls = 'scrim') => S.push({ id, name, accent, cam, html, cls });
  const prof = (url, label = 'View profile') => (url ? `<a class="plink" href="${safeUrl(url)}" target="_blank" rel="noopener">${label} ↗</a>` : '');
  const gUrl = g && `https://github.com/${encodeURIComponent(g.login)}`;
  const hAcc = h ? (h.accounts?.length ? h.accounts : h.user ? [h.user] : []) : [];
  const hUrls = hAcc.map((u) => `https://huggingface.co/${encodeURIComponent(u)}`);
  const pUrl = d.pypi?.user && `https://pypi.org/user/${encodeURIComponent(d.pypi.user)}/`;
  const chips = [['GitHub', 'github', g, ACCENT.github, gUrl], ['Vercel', 'vercel', v, ACCENT.vercel], ['Hugging Face', 'huggingface', h, ACCENT.huggingface, hUrls[0]],
    ['Cloudflare', 'cloudflare', c, ACCENT.cloudflare], ['PyPI', 'pypi', d.pypi, ACCENT.pypi, pUrl]]
    .filter((x) => x[2]).map(([n, k, , col, u]) => (u ? `<a class="chip mono" href="${safeUrl(u)}" target="_blank" rel="noopener" style="--c:${col}">${logo(k)}${n}</a>` : `<span class="chip mono" style="--c:${col}">${logo(k)}${n}</span>`)).join('');

  const vn = new Set((v?.topProjectsByRequests || []).map((x) => String(x.name).toLowerCase())); // already counted by Vercel
  const ex = (Array.isArray(d.extra?.requests) ? d.extra.requests : []).map((x) => ({ ...x, name: String(x.name ?? ''), requests: +x.requests || 0, users: +x.users || 0 }))
    .filter((x) => x.requests > 0 && x.name && !vn.has(x.name.toLowerCase())), exSum = ex.reduce((t, x) => t + x.requests, 0);
  const rq = (v?.requests || 0) + (c?.requests90d || 0) + exSum;
  const PLAT = { vercel: [`${logo('vercel')}Vercel`, ACCENT.vercel], huggingface: [`${logo('huggingface')}HF Space`, ACCENT.huggingface], cloudflare: [`${logo('cloudflare')}Cloudflare Worker`, ACCENT.cloudflare] };
  const plat = (p) => (Object.hasOwn(PLAT, p) ? PLAT[p] : null);
  const hs = [[rq, 'requests'], [g?.total, 'contributions'], [v?.deployments, 'deploys']].filter((x) => x[0] > 0)
    .map(([n, l]) => `<div class="hs">${num(n, 'hsv')}<span class="mono dim">${l}</span></div>`).join('');

  const rib = [...(v?.topProjectsByRequests || []).slice(0, 5).map((x) => ['vercel', x.name]), ...ex.map((x) => [Object.hasOwn(ICONS, x.platform) ? x.platform : 'vercel', x.name]),
    ...(c?.topWorkers || []).slice(0, 3).map((x) => ['cloudflare', x.name]), ...(g?.topRepos || []).slice(0, 5).map((x) => ['github', x.name.split('/')[1]]),
    ...(d.pypi?.top || []).slice(0, 3).map((x) => ['pypi', x.name]), ...(h?.top || []).slice(0, 3).map((x) => ['huggingface', x.id.split('/').pop()])]
    .filter(([, n], i, a) => n && a.findIndex((y) => y[1] === n) === i);
  const ri = rib.map(([k, n]) => `<span class="ri">${logo(k)}${esc(n)}</span>`).join('');
  add('intro', 'Intro', ACCENT.github, { az: 0.95, el: 0.22, r: 46, op: 1, ty: 1 }, `
    <div class="wrap intro">
      ${g ? `<span class="who r"><img src="${safeUrl(g.avatar)}" alt="" width="34" height="34"><span>@${esc(g.login)}</span></span>` : ''}
      <div class="mega year r" style="--i:1">${Y}</div>
      <h1 class="h r" style="--i:2">Your year in <em>code</em>, ships &amp; models.</h1>
      ${hs ? `<div class="hstats r" style="--i:3">${hs}</div>` : ''}
      <div class="chips r" style="--i:4">${chips}</div>
      <div class="cue mono dim r" style="--i:5">Scroll<span></span></div>
    </div>
    ${rib.length ? `<div class="ribbon r" style="--i:6" aria-hidden="true"><div class="rtrack">${ri.repeat(2 * Math.ceil(10 / rib.length))}</div></div>` : ''}`);

  if (rq > 0) {
    const M = v?.requestsMonthly, mx = M ? Math.max(...M) : 0, pk = M ? M.indexOf(mx) : -1;
    const days = Math.max(1, Math.ceil((Math.min(Date.parse(d.generatedAt) || Date.now(), Date.UTC(Y, 11, 31, 23, 59, 59)) - Date.UTC(Y, 0, 1)) / 864e5));
    const avg = ((v?.requests || 0) + exSum) / days + (c?.requests90d || 0) / 90;
    const est = ex.some((x) => x.estimated);
    const bits = [v?.requests > 0 && `${fmt(v.requests)} from Vercel`, c?.requests90d > 0 && `${fmt(c.requests90d)} from Cloudflare Workers*`,
      exSum > 0 && `${fmt(exSum)} from ${ex.length <= 2 ? ex.map((x) => esc(x.name)).join(' and ') : 'other sources'}${est ? '†' : ''}`].filter(Boolean);
    const lede = bits.length > 1 ? `${bits.slice(0, -1).join(', ')} and ${bits.at(-1)}` : bits[0];
    const notes = [c?.requests90d > 0 && '* Cloudflare covers the last 90 days only (free plan window).', est && '† Estimated from your own traffic data.'].filter(Boolean);
    add('requests', 'Traffic', ACCENT.requests, { az: 0.55, el: 1.4, r: 42, op: 0.35, ty: 0 }, `
      <div class="wrap${mx > 0 ? ' split' : ''}">
        <div><p class="eyebrow mono r">Requests served · ${Y}</p>
          ${num(rq, 'mega r" style="--i:1')}
          <p class="h r" style="--i:2;font-size:clamp(2rem,4.6vw,4rem)">requests <em>served</em>.</p>
          <p class="lede r" style="--i:3">${lede}. Real traffic, hitting what you shipped.</p>
          <div class="pills">
            ${v?.functionInvocations > 0 ? `<div class="pill r" style="--i:4"><span class="mono dim">Function invocations</span>${num(v.functionInvocations, 'pv')}</div>` : ''}
            ${avg >= 1 ? `<div class="pill r" style="--i:5"><span class="mono dim">Avg / day</span>${num(Math.round(avg), 'pv')}</div>` : ''}
          </div>
          ${notes.length ? `<p class="note mono dim r" style="--i:6">${notes.join(' ')}</p>` : ''}</div>
        ${mx > 0 ? `<div class="card r" style="--i:3"><div class="label mono"><span>Vercel requests by month</span><span>${fmt(v.requests)}</span></div>
          <div class="plot" role="group" aria-label="Vercel requests per month">
            ${M.map((n, k) => `<button type="button" class="col${k === pk ? ' peak' : ''}" style="--v:${(n / mx).toFixed(4)};--i:${k}" data-t="${MON[k]} · ${short(n)}" aria-label="${MON[k]}: ${fmt(n)} requests"><b></b>${k === pk ? `<span class="callout mono" aria-hidden="true" style="--tx:${k < 2 ? '-18%' : k > 9 ? '-82%' : '-50%'}">${MON[k]} · ${short(n)}</span>` : ''}</button>`).join('')}
            <span class="ctip mono" aria-hidden="true"></span>
          </div>
          <div class="months mono dim" aria-hidden="true">${MON.map((m) => `<span>${m[0]}</span>`).join('')}</div></div>` : ''}
      </div>`);
  }

  const PR = [
    ...(v?.topProjectsByRequests || []).map((x) => ({ name: x.name, requests: x.requests, platform: 'vercel', url: x.url, sub: x.note || (x.instances > 1 ? `${x.instances} instances` : '') })),
    ...ex.map((x) => ({ name: x.name, requests: x.requests, platform: x.platform, url: x.url, est: x.estimated, sub: x.users ? `${fmt(x.users)} ${x.usersLabel || 'users'}` : x.note || '', title: x.note || '' })),
    ...(c?.topWorkers || []).map((w) => ({ name: w.name, requests: w.requests, platform: 'cloudflare', sub: 'last 90 days' })),
  ].filter((x) => x.requests > 0).map((x) => ({ ...x, name: String(x.name) })).sort((a, b) => b.requests - a.requests).slice(0, 6);
  if (PR.length) {
    const parts = [...(v?.requestsByAccount || []).map((x, i) => [x.name, x.requests, ['#7dd3fc', '#ededed', '#a78bfa', '#34d399'][i % 4]]),
      ...(c?.requests90d > 0 ? [['Cloudflare Workers', c.requests90d, ACCENT.cloudflare]] : []), ...ex.map((x) => [x.name, x.requests, (plat(x.platform) || [])[1] || ACCENT.requests])]
      .filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]);
    const tot = parts.reduce((t, x) => t + x[1], 0) || 1, pc = (n) => (n / tot * 100 < 1 ? '<1' : Math.round(n / tot * 100));
    const top = PR[0];
    add('projects', 'Top projects', ACCENT.projects, { az: 0.1, el: 0.45, r: 34, op: 0.45, ty: 1 }, `
      <div class="wrap split">
        <div><p class="eyebrow mono r">Top projects by requests</p>
          <h2 class="h r" style="--i:1${top.name.length > 18 ? ';font-size:clamp(2rem,4.4vw,3.8rem)' : ''}"><em>${esc(top.name).replace(/([_.-])/g, '$1<wbr>')}</em> carried ${short(top.requests)}.</h2>
          <p class="lede hide-s r" style="--i:2">Your busiest project of the year${PR.length > 1 ? ', with the rest of the podium ranked beside it' : ''}.</p></div>
        <div style="display:grid;gap:1rem;min-width:0">
          <ol class="rank proj">${PR.map((x, i) => {
            const [label, col] = plat(x.platform) || [esc(x.platform || 'Other'), ACCENT.requests];
            const name = /^https:\/\//i.test(x.url || '') ? `<a href="${safeUrl(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a>` : `<a>${esc(x.name)}</a>`;
            return `<li class="card r" style="--i:${i + 3};--b:${rb(x.requests, PR, 'requests')}"${x.title ? ` title="${esc(x.title)}"` : ''}><span class="n">${i + 1}</span><div class="t">${name}<p><span class="badge" style="--c:${col}">${label}</span>${x.sub ? ` ${esc(x.sub)}` : ''}</p></div><span class="v">${short(x.requests)}<small class="${x.est ? 'est' : ''}">${x.est ? 'est.' : 'requests'}</small></span></li>`;
          }).join('')}</ol>
          ${parts.length > 1 ? `<div class="share r" style="--i:9"><div class="label mono dim"><span>Who served it</span><span>${parts.length} sources</span></div>
            <div class="stack">${parts.map(([, n, col], i) => `<i style="--p:${(n / tot * 100).toFixed(2)};--c:${col};--i:${i}"></i>`).join('')}</div>
            <ul class="mini">${parts.slice(0, 3).map(([name, n, col]) => `<li><span class="dot" style="--c:${col}"></span>${esc(name)} ${pc(n)}%</li>`).join('')}${parts.length > 3 ? `<li>+${parts.length - 3} more</li>` : ''}</ul></div>` : ''}
        </div>
      </div>`);
  }

  if (g) {
    const pct = Math.round(100 * g.activeDays / g.days.length);
    add('total', 'GitHub', ACCENT.github, { az: -0.42, el: 0.42, r: 44, op: 1, ty: -9 }, `
      <div class="wrap"><div class="hero-num">
        <p class="eyebrow mono r">${logo('github')}GitHub · ${Y}${prof(gUrl)}</p>
        ${num(g.total, 'mega r" style="--i:1')}
        <p class="h r" style="--i:2;font-size:clamp(2rem,4.6vw,4rem)">contributions. You showed up <em>${pct}%</em> of days.</p>
        <p class="lede r" style="--i:3">${g.activeDays} active days across ${g.reposContributed} repositories. ${fine ? 'Hover the skyline: every tower is one day.' : 'Every tower behind this is one day of your year.'}</p>
      </div></div>`, 'bottom');

    add('breakdown', 'GitHub', ACCENT.github, { az: -1.25, el: 0.95, r: 58, op: 0.5, ty: 0 }, `
      <div class="wrap split">
        <div><p class="eyebrow mono r">The breakdown</p>
          <h2 class="h r" style="--i:1">${fmt(g.commits)} commits. <em>Not one was boring.</em></h2>
          <p class="lede r" style="--i:2">${g.private ? `Plus ${fmt(g.private)} contributions in private repos you can't talk about.` : 'Every single one in the open.'}</p></div>
        <div class="grid4">
          ${card('Commits', g.commits, '', 1, 'feature')}${card('Pull requests', g.prs, '', 2)}${card('Issues', g.issues, '', 3)}${card('Reviews', g.reviews, '', 4)}
        </div>
      </div>`);

    const order = [1, 2, 3, 4, 5, 6, 0], wmax = Math.max(...g.weekdays, 1), top = g.weekdays.indexOf(wmax);
    add('rhythm', 'Rhythm', ACCENT.github, { az: -1.62, el: 0.3, r: 34, op: 0.55, ty: 1 }, `
      <div class="wrap split">
        <div><p class="eyebrow mono r">Rhythm</p>
          <div class="r" style="--i:1;display:flex;align-items:baseline;gap:.8rem;flex-wrap:wrap">${num(g.longestStreak, 'mega')}<span class="unit">day streak</span></div>
          <p class="lede r" style="--i:2">Your longest run without missing a day. Biggest day: <strong>${day(g.bestDay.date)}</strong>, with ${g.bestDay.count} contributions.</p></div>
        <div class="card r" style="--i:3">
          <div class="label mono"><span>By weekday</span><span>${fmt(g.total)} total</span></div>
          <p class="big" style="margin-top:1rem;font-size:clamp(1.8rem,3.4vw,2.6rem)">${WEEK_LONG[top]}s were yours.</p>
          <div class="week">${order.map((w, i) => `<div class="${w === top ? 'top' : ''}"><b style="--v:${(g.weekdays[w] / wmax).toFixed(3)};--i:${i}"></b><span class="mono dim">${WEEK[w]}</span></div>`).join('')}</div>
        </div>
      </div>`);

    if (g.topRepos.length) add('repos', 'Repos', ACCENT.github, { az: -2.1, el: 0.75, r: 54, op: 0.4, ty: 0 }, `
      <div class="wrap split">
        <div><p class="eyebrow mono r">Where it went</p>
          <h2 class="h r" style="--i:1${g.topRepos[0].name.length > 22 ? ';font-size:clamp(2rem,4.4vw,3.8rem)' : ''}"><em>${esc(g.topRepos[0].name.split('/')[1]).replace(/([_.-])/g, '$1<wbr>')}</em> got the most of you.</h2>
          <p class="lede r" style="--i:2">${g.reposContributed} repositories got commits this year. These five got the lion's share.</p></div>
        <ol class="rank">${g.topRepos.slice(0, 5).map((r, i) => `
          <li class="card r" style="--i:${i + 1};--b:${rb(r.commits, g.topRepos, 'commits')}"><span class="n">${i + 1}</span>
            <div class="t"><a href="${safeUrl(r.url)}" target="_blank" rel="noopener">${esc(r.name.split('/')[1])}</a>
              <p>${r.lang ? `<span class="dot" style="--c:${esc(r.lang.color)}"></span>${esc(r.lang.name)} · ` : ''}★ ${fmt(r.stars)}</p></div>
            <span class="v">${r.commits}<small>commits</small></span></li>`).join('')}</ol>
      </div>`);

    if (g.languages.length) add('langs', 'Languages', g.languages[0].color || ACCENT.github, { az: -2.9, el: 0.45, r: 44, op: 0.45, ty: 1 }, `
      <div class="wrap split">
        <div><p class="eyebrow mono r">Native tongue</p>
          <h2 class="h r" style="--i:1">You spoke <em style="color:${esc(g.languages[0].color)}">${esc(g.languages[0].name)}</em>.</h2>
          <p class="lede r" style="--i:2">${Math.round(g.languages[0].pct)}% of the code in repos you pushed to this year${g.languages[1] ? `, with ${esc(g.languages[1].name)} as your second language` : ''}.</p></div>
        <div class="card r" style="--i:3">
          <div class="label mono"><span>Language mix</span><span>${g.languages.length} langs</span></div>
          <div class="stack">${g.languages.map((l, i) => `<i style="--p:${l.pct};--c:${esc(l.color)};--i:${i}"></i>`).join('')}</div>
          <ul class="legend">${g.languages.map((l) => `<li><span><span class="dot" style="--c:${esc(l.color)}"></span>${esc(l.name)}</span><span>${l.pct}%</span></li>`).join('')}</ul>
        </div>
      </div>`);

    add('builder', 'Builder', ACCENT.github, { az: -3.9, el: 1.15, r: 62, op: 0.5, ty: 0 }, `
      <div class="wrap" style="text-align:center">
        <p class="eyebrow mono r" style="justify-content:center">Builder mode</p>
        <h2 class="h r" style="--i:1">You started <em>${g.newRepos}</em> new repos.</h2>
        <div class="grid3">${card('Stars, all repos', g.totalStars, 'Across everything you own', 2, 'feature')}${card('Stars on new repos', g.starsOnNewRepos, `Earned by ${Y}'s projects`, 3)}${card('Followers', g.followers, 'People watching you build', 4)}</div>
      </div>`);
  }

  if (v) add('vercel', 'Vercel', ACCENT.vercel, { az: -4.8, el: 0.6, r: 50, op: 0.4, ty: 0 }, `
    <div class="wrap split">
      <div><p class="eyebrow mono r">${logo('vercel')}Vercel · ${Y}${v.scopes > 1 ? ` · ${v.accounts > 1 ? "across " + v.accounts + " accounts" : "across " + v.scopes + " workspaces"}` : ''}</p>
        ${num(v.deployments, 'mega r" style="--i:1')}
        <p class="h r" style="--i:2;font-size:clamp(2rem,4.6vw,4rem)">deployments. <em>${v.production}</em> to production.</p>
        ${v.frameworks.length ? `<div class="tags r" style="--i:3">${v.frameworks.map((f) => `<span class="tag">${esc(f.name)} × ${f.count}</span>`).join('')}</div>` : ''}</div>
      <div style="display:grid;gap:.9rem">
        <div class="grid4">
          <div class="card r" style="--i:2"><div class="label mono"><span>Success rate</span></div><div class="ring" style="--v:${v.successRate}" data-v="${v.successRate}%"></div></div>
          ${card('Projects', v.projects, `${v.newProjects} new this year`, 3)}
        </div>
        ${v.topProjects.length ? `<ol class="rank">${v.topProjects.slice(0, 3).map((p, i) => `<li class="card r" style="--i:${i + 4};--b:${rb(p.count, v.topProjects, 'count')}"><span class="n">${i + 1}</span><div class="t"><a>${esc(p.name)}</a></div><span class="v">${p.count}<small>deploys</small></span></li>`).join('')}</ol>` : ''}
      </div>
    </div>`);

  if (h) {
    const total = h.models + h.datasets + h.spaces;
    add('hf', 'Hugging Face', ACCENT.huggingface, { az: -5.6, el: 0.35, r: 40, op: 0.4, ty: 1 }, `
      <div class="wrap split">
        <div><p class="eyebrow mono r">${logo('huggingface')}Hugging Face${h.accounts?.length > 1 ? ` · ${h.accounts.length} accounts` : ''}${hAcc.length > 1 ? hAcc.map((u, i) => prof(hUrls[i], '@' + esc(u))).join('') : prof(hUrls[0])}</p>
          <h2 class="h r" style="--i:1"><em>${total}</em> repos on the Hub. ${h.created} born in ${Y}.</h2>
          <p class="lede r" style="--i:2">${h.likes + h.downloads < 500 ? `${fmt(h.likes)} likes across your work. ${h.spaces > 0 && h.spaces >= Math.max(h.models, h.datasets) ? 'Spaces were your playground.' : 'Plenty of it is out in the open.'}` : `${fmt(h.likes)} likes and ${fmt(h.downloads)} downloads in the last month. The open-source ML crowd noticed.`}</p></div>
        <div style="display:grid;gap:.9rem">
          ${stats([['Models', h.models], ['Datasets', h.datasets], ['Spaces', h.spaces]])}
          ${h.top.length ? `<ol class="rank">${h.top.slice(0, 3).map((x, i) => `<li class="card r" style="--i:${i + 5};--b:${rb(x.likes, h.top, 'likes')}"><span class="n">${i + 1}</span><div class="t"><a href="https://huggingface.co/${x.kind === 'model' ? '' : x.kind + 's/'}${esc(x.id)}" target="_blank" rel="noopener">${esc(x.id.split('/').pop())}</a><p>${x.kind}${x.sdk ? ' · ' + esc(x.sdk) : ''}</p></div><span class="v">♥ ${fmt(x.likes)}<small>${x.downloads ? fmt(x.downloads) + ' dl' : esc(x.sdk || x.kind)}</small></span></li>`).join('')}</ol>` : ''}
        </div>
      </div>`);
  }

  const py = d.pypi;
  if (py?.packages) {
    const win = py.downloadsWindowDays || 180;
    add('pypi', 'PyPI', ACCENT.pypi, { az: -6.2, el: 0.6, r: 38, op: 0.4, ty: 0 }, `
      <div class="wrap split">
        <div><p class="eyebrow mono r">${logo('pypi')}PyPI · ${Y}${prof(pUrl)}</p>
          <h2 class="h r" style="--i:1">${py.newPackages ? `<em>${py.newPackages}</em> package${py.newPackages > 1 ? 's' : ''} shipped to PyPI.` : py.releases ? `<em>${py.releases}</em> release${py.releases > 1 ? 's' : ''} on PyPI.` : `<em>${py.packages}</em> package${py.packages > 1 ? 's' : ''} on PyPI.`}</h2>
          <p class="lede r" style="--i:2">${py.releases} release${py.releases === 1 ? '' : 's'} in ${Y}${py.downloads ? `, and ${fmt(py.downloads)} downloads ${Y === new Date(d.generatedAt).getUTCFullYear() ? `in the last ${win} days` : `in ${Y} (last ${win} days tracked)`}` : ''}.</p></div>
        <div style="display:grid;gap:.9rem">
          ${stats([['Packages', py.packages], ['Releases', py.releases], [`Downloads · ${win}d`, py.downloads]])}
          ${py.top?.length ? `<ol class="rank">${py.top.slice(0, 4).map((x, i) => `<li class="card r" style="--i:${i + 5};--b:${rb(x.downloads, py.top, 'downloads')}"><span class="n">${i + 1}</span><div class="t"><a href="${safeUrl(x.url)}" target="_blank" rel="noopener">${esc(x.name)}${x.first?.startsWith(String(Y)) ? `<span class="badge" style="--c:${ACCENT.pypi}">New</span>` : ''}</a><p>${esc(x.summary)}</p></div><span class="v">${fmt(x.downloads)}<small>downloads</small></span></li>`).join('')}</ol>` : ''}
        </div>
      </div>`);
  }

  if (c) add('cf', 'Cloudflare', ACCENT.cloudflare, { az: -6.9, el: 0.85, r: 56, op: 0.45, ty: 0 }, `
    <div class="wrap split">
      <div><p class="eyebrow mono r">${logo('cloudflare')}Cloudflare · the edge</p>
        <h2 class="h r" style="--i:1">${c.workers + c.pages ? `<em>${c.workers + c.pages}</em> things running on the edge.` : (c.zones + c.r2 + c.d1 + c.kv) ? `<em>${c.zones + c.r2 + c.d1 + c.kv}</em> things on Cloudflare.` : '<em>Cloudflare</em>, quietly.'}</h2>
        <p class="lede r" style="--i:2">${c.newWorkers ? `${c.newWorkers} Workers deployed for the first time in ${Y}. ` : ''}${c.requests90d > 0 ? 'Request counts cover the last 90 days, the free plan analytics window. ' : ''}Your code ran a few milliseconds from everyone.</p>
        ${c.top?.length && !(c.requests90d > 0 && c.topWorkers?.length) ? `<div class="tags r" style="--i:3">${c.top.map((t) => `<span class="tag">${esc(t.name)}</span>`).join('')}</div>` : ''}</div>
      <div style="display:grid;gap:.9rem">
        ${stats([['Workers', c.workers], ['Pages', c.pages], ['Zones', c.zones], ['R2 buckets', c.r2], ['D1 DBs', c.d1], ['KV', c.kv]], 2, true)}
        ${c.requests90d > 0 ? card('Requests · last 90 days', c.requests90d, '', 8, 'feature') : ''}
        ${c.requests90d > 0 && c.topWorkers?.length ? `<ol class="rank">${c.topWorkers.slice(0, 3).map((w, i) => `<li class="card r" style="--i:${i + 9};--b:${rb(w.requests, c.topWorkers, 'requests')}"><span class="n">${i + 1}</span><div class="t"><a>${esc(w.name)}</a></div><span class="v">${fmt(w.requests)}<small>requests</small></span></li>`).join('')}</ol>` : ''}
      </div>
    </div>`);

  // persona: first rule that fits
  const weekend = g ? (g.weekdays[0] + g.weekdays[6]) / Math.max(g.total, 1) : 0;
  const [persona, why] =
    v?.deployments > 300 ? ['The Shipper', `${fmt(v.deployments)} deploys. You don't wait for Friday, Friday waits for you.`] :
    g?.longestStreak >= 100 ? ['The Relentless', `${g.longestStreak} days in a row. Consistency is your unfair advantage.`] :
    weekend > 0.36 ? ['Weekend Warrior', `${Math.round(weekend * 100)}% of your work happened on weekends. Side projects are the main project.`] :
    h?.created >= 5 ? ['The Model Maker', `${h.created} new things on the Hub. The GPUs know your name.`] :
    g?.languages.length >= 5 ? ['The Polyglot', `${g.languages.length} languages, zero hesitation.`] :
    ['The Builder', 'You made things. That is the whole job.'];
  const sum = [
    rq > 0 && ['Requests', rq], g && ['Contributions', g.total], g && ['Day streak', g.longestStreak], v && ['Deployments', v.deployments],
    g && ['Stars', g.totalStars], h && ['Hub likes', h.likes], c && ['Edge apps', c.workers + c.pages], g && ['New repos', g.newRepos],
  ].filter(Boolean).slice(0, 6);
  const tl = g?.languages[0], tr = g?.topRepos[0];
  const tcard = `<div class="tc r" style="--i:3"><button type="button" class="tcard" aria-pressed="false" aria-label="Your ${Y} persona: ${persona}. Press to flip.">
    <span class="tc-in">
      <span class="face front"><span class="sheen"></span>
        <span class="tc-top mono"><span>Dev Wrapped</span><span>${Y}</span></span>
        ${g ? `<img class="tc-av" src="${safeUrl(g.avatar)}" alt="" width="84" height="84">` : '<span class="tc-av mono">DW</span>'}
        <span class="tc-mid"><span class="tc-p">${persona}</span>${g ? `<span class="tc-u mono">@${esc(g.login)}</span>` : ''}</span>
        <span class="tc-bot"><span class="tc-y">${Y}</span><span class="tc-hint mono dim">${fine ? 'Click' : 'Tap'} to flip ↻</span></span>
      </span>
      <span class="face back"><span class="sheen"></span>
        <span class="tc-top mono"><span>${Y} in numbers</span><span>↻</span></span>
        <span class="tc-grid">${sum.map(([l, n]) => `<span class="tc-s"><b>${fmt(n)}</b><small class="mono dim">${l}</small></span>`).join('')}</span>
        <span class="tc-rows">${tl ? `<span class="tc-row"><small class="mono dim">Top language</small><b><i class="dot" style="--c:${esc(tl.color)}"></i>${esc(tl.name)}</b></span>` : ''}${tr ? `<span class="tc-row"><small class="mono dim">Top repo</small><b>${esc(tr.name.split('/')[1])}</b></span>` : ''}</span>
      </span>
    </span></button></div>`;
  add('finale', 'Wrapped', ACCENT.finale, { az: -7.6, el: 1.25, r: 74, op: 0.7, ty: 0 }, `
    <div class="wrap finale">
      <p class="eyebrow mono r">Your ${Y} persona</p>
      <p class="lede r" style="--i:2">${why}</p>
      ${tcard}
      <div class="actions r" style="--i:7">
        <div class="share-wrap">
          <button class="btn primary" data-act="menu" aria-expanded="false" aria-controls="share-menu">Share your year</button>
          <div class="menu" id="share-menu" hidden>
            <button class="mi" data-act="copy">Copy link</button>
            <button class="mi" data-act="x">Post on X</button>
            <button class="mi" data-act="native" hidden>More…</button>
          </div>
        </div>
        <button class="btn" data-act="replay">Replay ↺</button>
      </div>
      <div class="actions links r" style="--i:8">
        <a class="btn" href="${REPO}" target="_blank" rel="noopener">${icon('github')} Star on GitHub</a>
        <a class="btn" href="${REPO}#make-yours" target="_blank" rel="noopener">Make your own</a>
        <a class="btn" href="${DEPLOY}" target="_blank" rel="noopener">${icon('vercel')} Deploy your own</a>
      </div>
      <p class="foot mono dim r" style="--i:9">Generated ${day(d.generatedAt.slice(0, 10), { month: 'short', day: 'numeric', year: 'numeric' })} · <a href="${REPO}" target="_blank" rel="noopener" title="${esc(REPO.replace(/^https:\/\//, ''))}">Made with Dev Wrapped ↗</a></p>
    </div>`);
  S.forEach((s, i) => (s.cam.az = 0.95 - i * 0.62)); // even camera steps for any mix of slides
  return { S, share: g ? `My ${Y} in code: ${fmt(g.total)} contributions and a ${g.longestStreak}-day streak. I'm "${persona}".` : `My ${Y} dev wrapped: "${persona}".` };
}

// ---------------- 3D skyline ----------------
function skyline(days, onHover) {
  const canvas = $('#scene');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: devicePixelRatio < 2, powerPreference: 'high-performance' }); }
  catch { canvas.remove(); return null; }
  const small = Math.min(innerWidth, innerHeight) < 700;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !small;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false; // ponytail: light + towers are static after grow, so bake the shadow map

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#060608');
  scene.fog = new THREE.Fog('#060608', 55, 140);
  const cam = new THREE.PerspectiveCamera(34, 1, 0.5, 300);

  scene.add(new THREE.HemisphereLight('#c9d2ff', '#050505', 0.7));
  const key = new THREE.DirectionalLight('#ffffff', 2.4);
  key.position.set(-18, 34, 22);
  key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -34, right: 34, top: 14, bottom: -14, near: 1, far: 90 });
  key.shadow.mapSize.set(1024, 512);
  key.shadow.bias = -0.0008;
  scene.add(key);
  const rim = new THREE.DirectionalLight(ACCENT.github, 3);
  rim.position.set(26, 8, -30);
  scene.add(rim);

  // layout: GitHub weeks run Sun..Sat, first week may be partial
  const first = new Date(days[0].date + 'T00:00:00Z').getUTCDay();
  const weeks = Math.ceil((days.length + first) / 7);
  const max = Math.max(...days.map((d) => d.count), 1);
  const geo = new RoundedBoxGeometry(0.84, 1, 0.84, 2, 0.09).translate(0, 0.5, 0);
  const mat = new THREE.MeshStandardMaterial({ color: ACCENT.github, roughness: 0.32, metalness: 0.18 });
  const mesh = new THREE.InstancedMesh(geo, mat, days.length);
  mesh.castShadow = mesh.receiveShadow = true;
  const m4 = new THREE.Matrix4(), col = new THREE.Color();
  const cells = days.map((d, i) => {
    const w = Math.floor((i + first) / 7), dow = (i + first) % 7, k = d.count / max;
    const lum = d.count ? 0.22 + 0.78 * Math.sqrt(k) : 0.045;
    mesh.setColorAt(i, col.setScalar(lum));
    return { x: (w - weeks / 2 + 0.5) * 1.02, z: (dow - 3) * 1.02, h: d.count ? 0.35 + Math.pow(k, 0.62) * 9 : 0.14, delay: w * 16 + dow * 6, lum };
  });
  scene.add(mesh);

  const slab = new THREE.Mesh(new RoundedBoxGeometry(weeks * 1.02 + 2, 0.6, 9.4, 2, 0.25),
    new THREE.MeshStandardMaterial({ color: '#0d0d12', roughness: 0.85 }));
  slab.position.y = -0.3; slab.receiveShadow = true;
  scene.add(slab);

  const t0 = performance.now();
  let growing = true;
  const grow = (now) => {
    let done = true;
    cells.forEach((c, i) => {
      let p = reduce ? 1 : Math.min(Math.max((now - t0 - 250 - c.delay) / 1100, 0), 1);
      if (p < 1) done = false;
      p = 1 - Math.pow(1 - p, 4);
      m4.makeScale(1, Math.max(c.h * p, 0.001), 1).setPosition(c.x, 0, c.z);
      mesh.setMatrixAt(i, m4);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (done) { growing = false; mesh.computeBoundingSphere(); }
  };

  // camera rig: eased toward a target pose set from scroll
  const cur = { az: 0.95, el: 0.22, r: 46, op: 1, ty: 1 }, tgt = { ...cur };
  const tint = new THREE.Color(ACCENT.github), ptr = { x: 0, y: 0, sx: 0, sy: 0, nx: 0, ny: 0, moved: false };
  const ray = new THREE.Raycaster();
  let hovered = -1, last = performance.now();

  let dirty = true, lastOp = '';
  const near = (a, b) => Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b) < 2e-3;
  const resize = () => {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false); dirty = true;
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  };
  addEventListener('resize', resize, { passive: true });
  resize();

  if (fine) addEventListener('pointermove', (e) => {
    ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1;
    ptr.nx = e.clientX; ptr.ny = e.clientY; ptr.moved = true;
  }, { passive: true });

  const setHover = (i) => {
    if (i === hovered) return;
    if (hovered >= 0) mesh.setColorAt(hovered, col.setScalar(cells[hovered].lum));
    if (i >= 0) mesh.setColorAt(i, col.setScalar(2.2));
    mesh.instanceColor.needsUpdate = true;
    hovered = i;
    onHover(i < 0 ? null : days[i]);
  };

  renderer.setAnimationLoop((now) => {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    const wasGrowing = growing;
    if (growing) { grow(now); renderer.shadowMap.needsUpdate = true; }
    // ponytail: skip frames when camera, pointer and tint have settled (idle = 0 GPU)
    let delta = Math.abs(ptr.x - ptr.sx) + Math.abs(ptr.y - ptr.sy);
    for (const p in tgt) delta += Math.abs(tgt[p] - cur[p]);
    if (!wasGrowing && !dirty && !ptr.moved && delta < 1e-4 && near(mat.color, tint)) return;
    dirty = delta > 1e-4 || !near(mat.color, tint);
    const k = reduce ? 1 : 1 - Math.exp(-dt * 3.2);
    for (const p in tgt) cur[p] += (tgt[p] - cur[p]) * k;
    ptr.sx += (ptr.x - ptr.sx) * k; ptr.sy += (ptr.y - ptr.sy) * k;
    mat.color.lerp(tint, k); rim.color.lerp(tint, k);
    if (near(mat.color, tint)) { mat.color.copy(tint); rim.color.copy(tint); }

    const az = cur.az + ptr.sx * 0.12, el = Math.min(Math.max(cur.el - ptr.sy * 0.05, 0.05), 1.45);
    const r = cur.r * (cam.aspect < 1 ? 1 + (1 - cam.aspect) * 0.9 : 1);
    cam.position.set(r * Math.cos(el) * Math.sin(az), r * Math.sin(el) + cur.ty, r * Math.cos(el) * Math.cos(az));
    cam.lookAt(0, cur.ty + 1.5, 0);
    const op = cur.op.toFixed(3); if (op !== lastOp) canvas.style.opacity = lastOp = op;

    if (fine && ptr.moved) {
      ptr.moved = false;
      if (cur.op > 0.85 && !growing) {
        ray.setFromCamera({ x: ptr.x, y: -ptr.y }, cam);
        setHover(ray.intersectObject(mesh)[0]?.instanceId ?? -1);
      } else setHover(-1);
    }
    renderer.render(scene, cam);
  });

  return {
    pose: (p) => Object.assign(tgt, p),
    accent: (hex) => tint.set(hex),
    unhover: () => setHover(-1),
    tip: ptr,
  };
}

// ---------------- interactions ----------------
// odometer: each digit is a 0-9 strip translated to its value; separators (, . k M) stay put
function countUp(el) {
  const to = +el.dataset.n, t = fmt(to);
  if (reduce || !to) return (el.textContent = t);
  el.classList.remove('go');
  el.setAttribute('role', 'img'); el.setAttribute('aria-label', t);
  el.innerHTML = `<span class="odo" aria-hidden="true">${[...t].map((ch, i) => /\d/.test(ch)
    ? `<span class="od"><span class="odr" style="--d:${ch};--t:${Math.min(1 + (t.length - 1 - i) * 0.1, 1.7).toFixed(2)}s">${'0123456789'.replace(/./g, '<i>$&</i>')}</span></span>`
    : `<span class="sep">${ch}</span>`).join('')}</span>`;
  void el.offsetWidth; // commit the 0 state, then roll
  el.classList.add('go');
}

function chartTips(root) {
  const hide = () => $$('.plot.tipping', root).forEach((p) => p.classList.remove('tipping'));
  $$('.plot', root).forEach((p) => {
    const tip = $('.ctip', p);
    const show = (e) => {
      const col = e.target.closest('.col'); if (!col) return;
      const pb = p.getBoundingClientRect(), cb = col.getBoundingClientRect(), bb = $('b', col).getBoundingClientRect();
      const x = Math.min(Math.max(cb.left + cb.width / 2 - pb.left, 46), pb.width - 46);
      tip.textContent = col.dataset.t;
      tip.style.setProperty('--px', x + 'px'); tip.style.setProperty('--py', Math.max(bb.top - pb.top - 8, 14) + 'px');
      p.classList.add('tipping');
    };
    p.addEventListener('pointerover', show); p.addEventListener('focusin', show); p.addEventListener('click', show);
    p.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && hide());
    p.addEventListener('focusout', hide);
  });
  root.addEventListener('pointerdown', (e) => { if (!e.target.closest('.plot')) hide(); }, { passive: true });
}

function tilt(root) {
  if (!fine || reduce) return;
  let hot = null, tc = null, mb = null;
  const rest = (el) => { el.classList.remove('hot'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
  root.addEventListener('pointermove', (e) => {
    const b = e.target.closest('.btn'), t = e.target.closest('.tcard'), el = e.target.closest('.card');
    if (mb && mb !== b) { mb.style.removeProperty('--bx'); mb.style.removeProperty('--by'); }
    if (b) { // magnetic button
      const r = b.getBoundingClientRect();
      b.style.setProperty('--bx', `${((e.clientX - r.left) / r.width - 0.5) * 10}px`);
      b.style.setProperty('--by', `${((e.clientY - r.top) / r.height - 0.5) * 8}px`);
    }
    mb = b;
    if (tc && tc !== t) rest(tc);
    tc = t;
    if (t) { // trading card tilt + holo sheen
      const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      t.classList.add('hot');
      t.style.setProperty('--ry', `${(x - 0.5) * 22}deg`); t.style.setProperty('--rx', `${(0.5 - y) * 18}deg`);
      t.style.setProperty('--mx', `${x * 100}%`); t.style.setProperty('--mxb', `${(1 - x) * 100}%`); t.style.setProperty('--my', `${y * 100}%`);
    }
    if (hot && hot !== el) { hot.classList.remove('hot'); hot.style.setProperty('--rx', '0deg'); hot.style.setProperty('--ry', '0deg'); }
    hot = el;
    if (!el) return;
    const bx = el.getBoundingClientRect(), x = (e.clientX - bx.left) / bx.width, y = (e.clientY - bx.top) / bx.height;
    el.classList.add('hot');
    el.style.setProperty('--ry', `${(x - 0.5) * 14}deg`);
    el.style.setProperty('--rx', `${(0.5 - y) * 12}deg`);
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
  }, { passive: true });
  root.addEventListener('pointerleave', () => { hot?.classList.remove('hot'); if (tc) rest(tc); });
  addEventListener('pointermove', (e) => { // intro year floats with the pointer
    const y = $('.year'); if (!y) return;
    y.style.setProperty('--tx', `${(e.clientX / innerWidth - 0.5) * 16}deg`);
    y.style.setProperty('--ty', `${(0.5 - e.clientY / innerHeight) * 12}deg`);
  }, { passive: true });
}

// ---------------- boot ----------------
const same = (u) => { try { return new URL(u, location.href).origin === location.origin; } catch { return false; } };
let src = new URLSearchParams(location.search).get('data') || 'data.json';
if (!same(src)) src = 'data.json';
const data = await fetch(src).then((r) => r.json()).catch(() => null);
const story = $('#story');
// HUD: link to this repo with a live star count (sessionStorage, 1h; hidden on any failure; never blocks)
const starEl = $('#star');
if (starEl) {
  starEl.href = REPO;
  starEl.innerHTML = `${icon('github')}<span>Star</span><b hidden></b>`;
  (async () => {
    try {
      const k = 'dw-stars', c = JSON.parse(sessionStorage.getItem(k) || 'null');
      let n = c && Date.now() - c.t < 36e5 ? c.n : null;
      if (n == null) {
        const r = await fetch(REPO.replace('github.com', 'api.github.com/repos'));
        if (!r.ok) return;
        n = (await r.json()).stargazers_count;
        sessionStorage.setItem(k, JSON.stringify({ n, t: Date.now() }));
      }
      if (typeof n === 'number') { const b = $('b', starEl); b.textContent = short(n); b.hidden = false; }
    } catch {}
  })();
}
if (!data) {
  story.innerHTML = `<section class="slide"><div class="wrap intro"><h1 class="h">No <em>data.json</em> yet.</h1><p class="lede">Run <code>node scripts/fetch.mjs</code>, then reload.</p></div></section>`;
} else {
  const { S, share } = build(data);
  document.title = `${data.github?.login ? '@' + data.github.login + ' · ' : ''}${data.year} Dev Wrapped`;
  story.innerHTML = S.map((s, i) => `<section class="slide ${s.cls}" id="s-${s.id}" data-i="${i}" aria-label="${esc(s.name)}">${s.html}</section>`).join('');
  const slides = $$('.slide', story);
  const bars = $('.bars');
  bars.innerHTML = S.map((s, i) => `<button role="tab" data-name="${esc(s.name)}" aria-label="${esc(s.name)} (${i + 1}/${S.length})"></button>`).join('');
  const tipEl = $('.tip');
  const sky = data.github?.days?.length ? skyline(data.github.days, (d) => {
    if (!d) return (tipEl.style.opacity = 0);
    tipEl.innerHTML = `<b>${d.count}</b> on ${day(d.date, { weekday: 'short', month: 'short', day: 'numeric' })}`;
    tipEl.style.opacity = 1;
  }) : null;
  if (!sky) $('#scene')?.remove();
  if (sky) addEventListener('pointermove', (e) => { tipEl.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`; }, { passive: true });

  let active = -1;
  const activate = (i) => {
    if (i === active) return;
    active = i;
    const s = S[i];
    document.documentElement.style.setProperty('--accent', s.accent);
    $('.chapter').textContent = s.name;
    $('#counter').textContent = `${String(i + 1).padStart(2, '0')} / ${String(S.length).padStart(2, '0')}`;
    $$('button', bars).forEach((b, j) => { b.style.setProperty('--fill', j <= i ? '100%' : '0%'); b.setAttribute('aria-selected', j === i); });
    sky?.accent(s.accent);
    const el = slides[i];
    if (!el.classList.contains('in')) { el.classList.add('in'); $$('[data-n]', el).forEach(countUp); }
  };
  // a slide is "active" once it crosses the vertical middle of the viewport
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && activate(+e.target.dataset.i)),
    { root: story, rootMargin: '-45% 0px -45% 0px' });
  slides.forEach((el) => io.observe(el));

  // scroll -> continuous camera pose between neighbouring slides
  let geo = [], H = 0; // slide tops/heights are cached; rebuilt only when sizes change
  const measure = () => { geo = slides.map((el) => ({ t: el.offsetTop, h: el.offsetHeight })); H = story.clientHeight; };
  measure();
  const lerpPose = () => {
    if (!sky) return;
    const y = story.scrollTop;
    let i = 0;
    while (i < slides.length - 1 && geo[i + 1].t <= y) i++;
    const a = S[i].cam, b = S[Math.min(i + 1, S.length - 1)].cam;
    const span = (geo[i + 1]?.t ?? Infinity) - geo[i].t;
    const t = Math.min(Math.max((y - geo[i].t) / span, 0), 1) || 0;
    const e = t * t * (3 - 2 * t);
    sky.pose(Object.fromEntries(Object.keys(a).map((k) => [k, a[k] + (b[k] - a[k]) * e])));
    if (S[i].id !== 'total') sky.unhover();
  };
  // slide leave: content drifts up and shrinks slightly as the next slide takes over (transform only)
  const wraps = slides.map((el) => $('.wrap', el));
  const leave = () => {
    const y = story.scrollTop;
    wraps.forEach((w, j) => {
      if (!w) return;
      const p = Math.min(Math.max((y + H - geo[j].t - geo[j].h) / H, 0), 1);
      if (p === w._p) return;
      w._p = p;
      w.style.transform = p ? `translate3d(0, ${(-p * 26).toFixed(1)}px, 0) scale(${(1 - p * 0.05).toFixed(4)})` : '';
    });
  };
  let raf = 0;
  const sched = () => { raf ||= requestAnimationFrame(() => { raf = 0; lerpPose(); if (!reduce) leave(); }); };
  story.addEventListener('scroll', sched, { passive: true });
  const ro = new ResizeObserver(() => { measure(); sched(); });
  ro.observe(story); slides.forEach((el) => ro.observe(el));
  lerpPose();

  const go = (i, b) => slides[Math.max(0, Math.min(i, slides.length - 1))].scrollIntoView({ behavior: b || (reduce ? 'auto' : 'smooth') });
  bars.addEventListener('click', (e) => { const b = e.target.closest?.('button'); if (b) go($$('button', bars).indexOf(b)); });
  addEventListener('keydown', (e) => {
    if (e.target.closest?.('.menu,.share-wrap')) return; // the share disclosure handles its own keys
    if ((e.key === ' ' || e.key === 'Enter') && e.target.closest?.('button,a,input,textarea')) return; // Space/Enter belong to the focused control
    if (e.target.closest?.('input,textarea')) return;
    if (['ArrowDown', 'PageDown', 'j', ' '].includes(e.key)) { e.preventDefault(); go(active + 1); }
    if (['ArrowUp', 'PageUp', 'k'].includes(e.key)) { e.preventDefault(); go(active - 1); }
    if (e.key === 'Home') { e.preventDefault(); go(0); }
    if (e.key === 'End') { e.preventDefault(); go(slides.length - 1); }
  });
  story.addEventListener('click', async (e) => {
    const flip = e.target.closest('.tcard');
    if (flip) flip.setAttribute('aria-pressed', flip.getAttribute('aria-pressed') !== 'true');
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'replay') { $$('.tcard', story).forEach((t) => t.setAttribute('aria-pressed', 'false')); slides.forEach((s) => s.classList.remove('in')); active = -1; closeMenu(); go(0, 'auto'); }
    if (act === 'menu') {
      const b = e.target.closest('button'), open = menu().hidden;
      menu().hidden = !open; b.setAttribute('aria-expanded', String(open));
      if (open) $('.mi:not([hidden])', menu())?.focus();
    }
    if (act === 'copy') {
      const b = e.target.closest('button');
      try { await navigator.clipboard.writeText(`${share} ${location.href}`); b.textContent = 'Copied ✓'; } catch { b.textContent = 'Copy failed'; }
      setTimeout(() => { b.textContent = 'Copy link'; closeMenu(); }, 1400);
    }
    if (act === 'x') { open(`https://x.com/intent/post?text=${encodeURIComponent(share)}&url=${encodeURIComponent(location.href)}`, '_blank', 'noopener'); closeMenu(); }
    if (act === 'native') { navigator.share({ title: document.title, text: share, url: location.href }).catch(() => {}); closeMenu(); }
  });
  // ---- share disclosure (copy / post on X / native): closes on Escape, focus leaving or an outside press
  const menu = () => $('.menu', story), menuBtn = () => $('[data-act=menu]', story);
  const closeMenu = (refocus = false) => {
    const m = menu(); if (!m || m.hidden) return;
    if (refocus || m.contains(document.activeElement)) menuBtn().focus();
    m.hidden = true; menuBtn().setAttribute('aria-expanded', 'false');
  };
  if (navigator.share) $('[data-act=native]', story)?.removeAttribute('hidden');
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(true); });
  addEventListener('pointerdown', (e) => { if (!e.target.closest?.('.share-wrap')) closeMenu(); }, { passive: true });
  $('.share-wrap', story)?.addEventListener('focusout', (e) => { if (!e.currentTarget.contains(e.relatedTarget)) { const m = menu(); m.hidden = true; menuBtn().setAttribute('aria-expanded', 'false'); } });

  // ---- cursor spotlight (desktop): one fixed element, transform only
  if (fine && !reduce) {
    const sp = document.createElement('div');
    sp.className = 'spot'; sp.setAttribute('aria-hidden', 'true');
    document.body.append(sp);
    let sx = 0, sy = 0, sr = 0;
    addEventListener('pointermove', (e) => {
      sx = e.clientX; sy = e.clientY;
      sr ||= requestAnimationFrame(() => { sr = 0; sp.style.transform = `translate3d(${sx}px, ${sy}px, 0)`; sp.style.opacity = 1; });
    }, { passive: true });
  }

  tilt(story);
  chartTips(story);
  story.focus({ preventScroll: true });
}
