// Sinh toàn bộ site tĩnh: /index.html + /<slug>/index.html cho mọi trang trong data/site.json
// (trang tĩnh, liên hệ...) + data/ ở gốc repo (sản phẩm, bài viết, danh mục - do CMS quản lý,
// xem GAS.md). Layout, template và CSS/JS đều là code tự viết; file JSON chỉ chứa dữ liệu.
// CI chạy lại script này sau mỗi lần Lưu/Xoá trong CMS (.github/workflows/build.yml) nên kết quả
// PHẢI tất định: không có dữ liệu nào thay đổi thì build lại không được sinh diff.
import fs from 'node:fs/promises';
import path from 'node:path';
import { localPath, PATH_OVERRIDES } from './lib/urls.mjs';
import * as T from './lib/templates.mjs';
import { loadCms, buildCmsPages, mediaIndex, BLOG } from './lib/cms.mjs';
import { loadSettings, fillSettings } from './lib/settings.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const WEB = path.resolve(ROOT, '..'); // thư mục gốc = web tĩnh
const DIST = WEB;
const read = (p) => fs.readFile(/^(js|css)\//.test(p) ? path.join(WEB, p) : path.join(ROOT, p), 'utf8');
const site = JSON.parse(await read('data/site.json'));
const REPO = path.resolve(WEB, '..');
const S = await loadSettings(REPO);
T.setSettings(S);

/* ---------- Dữ liệu CMS (data/) gộp vào site.pages ---------- */
const cmsData = await loadCms(REPO);
const cms = buildCmsPages(cmsData, { hotline: S.hotline });
for (const p of Object.keys(cms.pages)) {
  if (site.pages[p]) console.warn('CẢNH BÁO: trang CMS trùng URL với site.json, bỏ trang CMS:', p);
  else site.pages[p] = cms.pages[p];
}
site.sidebar.posts = cms.latestPosts.slice(0, 5);
const freshCard = (it) => cms.productCards.get(it.href) || null;
site.sidebar.featured = site.sidebar.featured.map(freshCard).filter(Boolean);
// Link viết tay (menu, khối trang chủ, banner) trỏ tới URL cũ đã chuyển hướng 301 trong _redirects
// (vd danh mục vừa đổi URL qua CMS) -> trỏ thẳng URL mới, khỏi đi vòng qua redirect.
const REDIRECTS = new Map();
for (const line of (await fs.readFile(path.join(WEB, '_redirects'), 'utf8').catch(() => '')).split('\n')) {
  const [src, dst] = line.trim().split(/\s+/);
  if (!src || src.startsWith('#') || !dst || src.includes('*') || dst.includes(':')) continue;
  REDIRECTS.set(src.endsWith('/') ? src : src + '/', dst);
}
const follow = (href) => {
  if (typeof href !== 'string' || !href.startsWith('/')) return href;
  const [p, hash = ''] = href.split('#');
  const to = REDIRECTS.get(decodeURI(p.split('?')[0]));
  return to ? to + (hash ? '#' + hash : '') : href;
};
const readJsVar = (src) => JSON.parse(src.slice(src.indexOf('=') + 1).trim().replace(/;\s*$/, ''));

/* ---------- Menu (đổi link sang /slug/) ---------- */
const MENU = readJsVar(await read('js/menu-data.js'));
const mapMenu = (items) => items.map((m) => ({ ...m, href: follow(localPath(m.href)), sub: mapMenu(m.sub || []) }));
MENU.menu = mapMenu(MENU.menu);
MENU.cats = mapMenu(MENU.cats);

/* ---------- Dữ liệu trang chủ: link + ảnh tuyệt đối ---------- */
const HOME = readJsVar(await read('js/data.js'));
const fixHome = (v, key) => {
  if (typeof v === 'string') {
    if (/^assets\//.test(v)) return '/' + v;
    if (/^(href|bhref)$/.test(key)) return follow(localPath(v));
    if (key === 'desc') return v.replace(/href="([^"]+)"/g, (m, h) => `href="${localPath(h)}"`);
    return v;
  }
  if (Array.isArray(v)) return v.map((x) => fixHome(x, key));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fixHome(x, k)]));
  return v;
};
const homeData = fixHome(HOME);
// Khối tin tức trang chủ = bài mới nhất; thẻ sản phẩm trang chủ lấy lại tên/giá/ảnh hiện tại,
// sản phẩm đã xoá qua CMS tự rơi khỏi khối (danh sách sản phẩm nào hiện ở đâu vẫn sửa tay).
homeData.news = cms.latestPosts.slice(0, 15);
homeData.alt = S.home_title; // alt mặc định của ảnh banner (js/home.js)
// Banner trang chủ quản lý ở tab "Quản lý website" (data/settings.json); chưa lưu lần nào = giữ data.js.
if (S.hero) homeData.hero = S.hero.map((h) => ({ href: h.href ? follow(localPath(h.href)) : null, lg: h.img, sm: h.img_mobile || h.img, img: h.img }));
if (S.home_banners) homeData.banners['151'] = S.home_banners.map((b) => ({ img: b.img, href: b.href ? follow(localPath(b.href)) : null, target: b.new_tab ? '_blank' : null }));
for (const sec of Object.values(homeData.products || {})) sec.items = sec.items.map(freshCard).filter(Boolean);
await fs.writeFile(path.join(WEB, 'js/data.js'), '/* Dữ liệu trang chủ (sản phẩm, bài viết, banner...) */\nwindow.TAHAWA_DATA = ' + JSON.stringify(homeData, null, 1) + ';\n');

/* ---------- Partials ---------- */
const P = {
  header: fillSettings(await read('src/partials/header.html'), S),
  hero: fillSettings(await read('src/partials/hero.html'), S),
  footer: fillSettings(await read('src/partials/footer.html'), S),
  floats: fillSettings(await read('src/partials/floats.html'), S),
  homeMain: fillSettings(await read('src/home-main.html'), S),
};

const ctx = { site, MENU, P, pages: site.pages };
const outputs = [];

function write(urlPath, html) {
  outputs.push([urlPath, html]);
}

/* ---------- Trang chủ ---------- */
// SEO 12/2026: trước đây mọi khối trang chủ do js/home.js điền sau khi tải -> HTML gốc chỉ ~15 chữ, không H1,
// ảnh banner (LCP) chờ JS mới tải. Nay build điền sẵn: H1, tiêu đề các khối, lưới sản phẩm (khối không phải
// carousel nên không xô lệch bố cục) và ảnh banner đầu tiên. home.js vẫn chạy và vẽ lại y hệt (cùng mẫu HTML).
const hEsc = (v) => String(v == null ? '' : v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hLink = (h) => (h ? hEsc(h) : '#');
const STARS = '<i class="fa fa-star"></i>'.repeat(5);
function homeCard(p) { // = productCard() trong js/home.js
  let buttons;
  if (p.btn === 'contact') buttons = '<a href="' + hLink(p.bhref) + '" class="btn-item btn-contact"><i class="fa fa-phone-alt"></i> <span>Liên hệ</span></a>';
  else if (p.btn === 'link') buttons = '<a href="' + hLink(p.bhref) + '" class="btn-item" rel="nofollow"><i class="fa fa-shopping-cart"></i> <span>MUA NGAY</span></a>';
  else buttons = '<div class="product-buttons-group"><button type="button" class="btn-item add_to_cart"><i class="fa fa-shopping-cart"></i> <span>Thêm vào giỏ hàng</span></button></div>';
  return '<div class="product-item" data-name="' + hEsc(p.name) + '" data-price="' + hEsc(p.price) + '" data-old="' + hEsc(p.old || '') + '" data-disc="' + hEsc(p.disc || '') + '" data-img="' + hEsc(p.img) + '" data-href="' + hEsc(p.href) + '">' +
    '<figure class="photoframe"><div class="img-product"><a href="' + hLink(p.href) + '"><img src="' + hEsc(p.img) + '" alt="' + hEsc(p.name) + '" loading="lazy" draggable="false"></a><div class="img-btns"></div></div>' +
    '<figcaption class="infor-product"><h3 class="product-title"><a href="' + hLink(p.href) + '" class="two-lines">' + hEsc(p.name) + '</a></h3>' +
    '<div class="review">' + STARS + '</div><p class="price"><strong class="new">' + hEsc(p.price) + '</strong>' +
    (p.old ? ' <span class="old">' + hEsc(p.old) + '</span>' : '') + (p.disc ? ' <span class="label-discount">' + hEsc(p.disc) + '</span>' : '') + ' </p>' +
    '<div class="btn-purchased">' + buttons + '</div></figcaption></figure></div>';
}
function prerenderHome(html) {
  const D = homeData;
  html = html.replace('<main class="page-content" id="page-content">',
    '<main class="page-content" id="page-content">\n    <h1 class="visually-hidden">' + hEsc(S.home_title) + '</h1>');
  html = html.replace(/(<h2 class="heading" data-heading="(\w+)">)(<\/h2>)/g, (m, open, k, close) =>
    open + hEsc(((D.products || {})[k] || {}).heading || '') + close);
  html = html.replace(/(<div class="product-grid" data-product-grid="(\w+)" data-cols="([^"]*)">)(<\/div>)/g, (m, open, k, cols, close) =>
    open + (((D.products || {})[k] || {}).items || []).map((p) => '<div class="' + hEsc(cols) + '">' + homeCard(p) + '</div>').join('') + close);
  const h = (D.hero || [])[0];
  if (h) {
    const lg = h.lg || h.img, sm = h.sm || lg;
    const pic = '<picture><source media="(min-width: 650px)" srcset="' + hEsc(lg) + '"><source media="(min-width: 350px)" srcset="' + hEsc(sm) + '">' +
      '<img src="' + hEsc(lg) + '" alt="' + hEsc(h.alt || D.alt || '') + '" draggable="false" fetchpriority="high"></picture>';
    html = html.replace(/(<div class="carousel carousel--slider carousel--hero" data-hero[^>]*>)(<\/div>)/,
      (m, open, close) => open + '<div class="hero-item">' + (h.href ? '<a href="' + hLink(h.href) + '">' + pic + '</a>' : pic) + '</div>' + close);
  }
  return html;
}
write('/', prerenderHome(T.layout(ctx, {
  path: '/', bodyClass: 'homepage', isHome: true,
  meta: { title: S.home_title, description: S.home_description, keywords: S.home_keywords, ogImage: S.og_image },
  main: P.homeMain, scripts: ['/js/data.js', '/js/home.js'],
})));

/* ---------- Các trang ---------- */
for (const [p, d] of Object.entries(site.pages)) {
  const html = T.renderPage(ctx, p, d);
  if (html) write(p, html);
}

/* ---------- Feed Google Merchant Center (đăng sản phẩm miễn phí lên Google Mua sắm) - SEO 12/2026 ---------- */
// Chỉ sản phẩm có giá. Hãng = tên danh mục con (vd bon-nuoc/son-ha -> "Sơn Hà"). Không có mã vạch -> identifier_exists=no.
{
  const SITE = 'https://www.adzo.vn';
  const x = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
  const plain = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const catBy = new Map(cmsData.productCats.map((c) => [c.path, c]));
  const items = [];
  for (const p of cmsData.products) {
    const d = cmsData.productDetails.get(p.slug);
    if (!d || !(Number(d.price) > 0)) continue;
    const img = (d.images || []).filter(Boolean)[0];
    if (!img) continue;
    const brandCat = (p.categories || []).map((c) => catBy.get(c)).filter((c) => c && c.parent)
      .sort((a, b) => b.path.split('/').length - a.path.split('/').length)[0];
    const desc = (plain(d.short_desc) || plain(d.content_html) || d.name).slice(0, 4900);
    const pt = (p.categories || []).map((c) => catBy.get(c)).filter(Boolean).map((c) => c.name).slice(0, 3).join(' > ');
    items.push('<item>' +
      `<g:id>${x(d.id)}</g:id><title>${x(String(d.name).slice(0, 150))}</title><description>${x(desc)}</description>` +
      `<link>${SITE}/${x(p.slug)}/</link><g:image_link>${SITE}${x(encodeURI(img))}</g:image_link>` +
      (d.images || []).filter(Boolean).slice(1, 6).map((i) => `<g:additional_image_link>${SITE}${x(encodeURI(i))}</g:additional_image_link>`).join('') +
      `<g:availability>${/hết/i.test(d.status || '') ? 'out_of_stock' : 'in_stock'}</g:availability>` +
      `<g:price>${Math.round(Number(d.price))} VND</g:price><g:condition>new</g:condition>` +
      (brandCat ? `<g:brand>${x(brandCat.name)}</g:brand>` : '') + '<g:identifier_exists>no</g:identifier_exists>' +
      (pt ? `<g:product_type>${x(pt)}</g:product_type>` : '') + '</item>');
  }
  await fs.writeFile(path.join(WEB, 'google-merchant-feed.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel>' +
    `<title>Adzo</title><link>${SITE}/</link><description>Sản phẩm Adzo</description>\n` + items.join('\n') + '\n</channel></rss>\n');
  console.log('merchant feed', items.length, 'sản phẩm');
}

/* ---------- Trang tìm kiếm + chỉ mục sản phẩm cho tìm kiếm ---------- */
const searchIndex = cms.searchIndex;
await fs.writeFile(path.join(WEB, 'js/search-index.js'), 'window.TAHAWA_SEARCH = ' + JSON.stringify(searchIndex) + ';\n');
write('/tim-kiem/', T.searchPage(ctx));
write('/checkout/', T.checkoutPage());

/* ---------- 404: chuyển hướng URL cũ (.html, thiếu "/") về /slug/ bằng JS ---------- */
write('/404.html', T.notFoundPage(ctx, PATH_OVERRIDES));

/* ---------- Ghi file vào dist/ ---------- */
await fs.mkdir(DIST, { recursive: true });
let count = 0;
for (const [urlPath, html] of outputs) {
  const file = urlPath.endsWith('.html') ? path.join(DIST, urlPath) : path.join(DIST, decodeURI(urlPath), 'index.html');
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html);
  count++;
}
// Dọn trang mồ côi: trang do build này sinh ra lần trước (mang dấu REDIRECT_SNIPPET của layout)
// nhưng lần này không còn (vd sản phẩm/bài/danh mục vừa xoá qua CMS) -> xoá, kẻo vẫn truy cập
// được và Google tiếp tục index. Trang tay không có dấu này (admin/...) không bị đụng.
const outFiles = new Set(outputs.map(([u]) => (u.endsWith('.html') ? path.join(DIST, u) : path.join(DIST, decodeURI(u), 'index.html'))));
const SKIP_DIRS = new Set(['_dev', 'assets', 'css', 'js', 'vendor', 'admin', 'node_modules']);
let removed = 0;
async function sweep(dir, top) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || (top && SKIP_DIRS.has(e.name))) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      await sweep(p, false);
      if (!(await fs.readdir(p)).length) await fs.rmdir(p);
    } else if (e.name === 'index.html' && !outFiles.has(p) && T.isGenerated(await fs.readFile(p, 'utf8'))) {
      await fs.unlink(p);
      removed++;
    }
  }
}
await sweep(DIST, true);
if (removed) console.log('removed', removed, 'orphan pages');

// Đường dẫn ở gốc site KHÔNG thuộc CMS (trang tĩnh, thư mục hệ thống...) - CMS đọc file này để
// chặn đặt URL sản phẩm/bài viết/danh mục trùng (GAS.md mục IV).
const cmsPaths = new Set(Object.keys(cms.pages).map((u) => decodeURI(u).replace(/^\/|\/$/g, '')));
const reserved = new Set(['admin', 'assets', 'css', 'js', 'vendor', '_dev', 'images', 'data']);
for (const e of await fs.readdir(DIST, { withFileTypes: true })) if (e.isDirectory() && !e.name.startsWith('.')) reserved.add(e.name);
for (const [u] of outputs) if (!u.endsWith('.html') && u !== '/') reserved.add(decodeURI(u).replace(/^\/|\/$/g, ''));
for (const p of cmsPaths) reserved.delete(p);
for (const p of cmsPaths) reserved.delete(p.split('/')[0]);
reserved.add(BLOG.path); // trang tổng tin tức: build sinh, CMS không được đặt URL trùng
await fs.writeFile(path.join(REPO, 'data/reserved-paths.json'), JSON.stringify([...reserved].sort(), null, 1) + '\n');

// Thư viện ảnh cho trình soạn thảo trong CMS (GAS.md mục II.6) - 1 dòng/ảnh để diff gọn.
const media = mediaIndex(cmsData);
await fs.writeFile(path.join(REPO, 'data/media-index.json'), '[\n' + media.map((r) => JSON.stringify(r)).join(',\n') + '\n]\n');

// Danh sách trang đã sinh (dùng cho sitemap + kiểm tra link)
const urls = outputs.map(([u]) => u).filter((u) => !u.endsWith('.html'));
await fs.writeFile(path.join(DIST, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n') + '\n</urlset>\n');
console.log('built', count, 'files');

/* ---------- SEO: canonical, meta, JSON-LD, robots.txt, sitemap.xml ---------- */
// lastmod của sitemap = ngày sửa thật trong data/ (sản phẩm, bài viết; danh mục = sản phẩm mới sửa nhất) - SEO 12/2026.
const LASTMOD = new Map();
for (const [u, d] of Object.entries(site.pages)) if (d && d.lastmod) LASTMOD.set(u, d.lastmod);
const newest = [...LASTMOD.values()].sort().pop();
if (newest) LASTMOD.set('/', newest);
await (await import('./seo.mjs')).run(LASTMOD);
