'use strict';
// Only these storefront files become public on Vercel.
// server/, scripts/, .server/ and the API source are NOT static output.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const vm = require('node:vm');
const ROOT = path.resolve(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const PRIVATE = path.join(ROOT, '.server');
const SITE = 'https://sentot.my.id';

fs.rmSync(PUBLIC, {recursive:true, force:true});
fs.mkdirSync(PUBLIC, {recursive:true});
fs.mkdirSync(PRIVATE, {recursive:true});
// Unique to this deployment, shared by every instance of its function.
// Generated at Vercel build time; never committed or downloaded to browsers.
fs.writeFileSync(path.join(PRIVATE, 'session-key.json'), JSON.stringify({key:crypto.randomBytes(32).toString('base64')}), {mode:0o600});
for (const relative of ['index.html','src/data.js','src/app.js','src/styles.css']) {
  const from = path.join(ROOT, relative), to = path.join(PUBLIC, relative);
  fs.mkdirSync(path.dirname(to), {recursive:true}); fs.copyFileSync(from, to);
}
function copyImages(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, {withFileTypes:true})) {
    const from = path.join(dir,e.name);
    if (e.isDirectory()) copyImages(from);
    else if (e.isFile() && /\.(?:png|jpe?g|webp|gif|avif|svg)$/i.test(e.name)) {
      const to = path.join(PUBLIC,path.relative(ROOT,from));
      fs.mkdirSync(path.dirname(to), {recursive:true}); fs.copyFileSync(from,to);
    }
  }
}
copyImages(path.join(ROOT,'assets'));
const pointer = fs.readFileSync(path.join(ROOT,'server','panel-redirect.html'),'utf8');
for (const name of ['panel-sentot-2026.html','panel-sentot-2026 (1).html','panel-sentot-2026 (2).html','admin.html','panel-admin.html']) {
  fs.writeFileSync(path.join(PUBLIC,name),pointer);
}

// ---------- Meta Commerce Manager / WhatsApp Business Catalog Feed (katalog-meta.csv) ----------
function imageDimensions(filePath) {
  if (!fs.existsSync(filePath)) return null;
  const buf = fs.readFileSync(filePath);
  if (buf.length > 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    for (let i = 2; i + 9 < buf.length;) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1];
      if (m === 0xd8 || m === 0x01 || m === 0xd9 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  return null;
}

function metaImageUrl(raw, requireMin500) {
  if (!raw) return '';
  if (/^https:\/\/cdn\.sanity\.io\//i.test(raw)) {
    const base = raw.split('?')[0];
    return base + '?w=800&h=800&fit=fill&bg=ffffff&fm=jpg&q=85';
  }
  if (/^https?:\/\//i.test(raw)) return raw;
  if (!/\.(?:jpe?g|png)$/i.test(raw)) return '';
  const rel = raw.replace(/^\/+/, '');
  if (requireMin500) {
    const dim = imageDimensions(path.join(ROOT, rel));
    if (!dim || dim.width < 500 || dim.height < 500) return '';
  }
  return SITE + '/' + encodeURI(rel);
}

function csvCell(val) {
  const s = String(val == null ? '' : val).replace(/[\r\n]+/g, ' ').trim();
  if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

function buildMetaCatalogCsv() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'src', 'data.js'), 'utf8'), ctx);
  const data = ctx.window.SA_DATA || {};
  const produk = Array.isArray(data.PRODUK) ? data.PRODUK : [];
  const brandDefault = (data.PROFIL && data.PROFIL.brandToko) || 'SOFIA COLLECTION';
  const headers = ['id', 'title', 'description', 'availability', 'condition', 'price', 'sale_price', 'link', 'image_link', 'additional_image_link', 'brand'];
  const rows = [headers.join(',')];

  for (const p of produk) {
    if (!p || !p.id || !(Number(p.harga) > 0)) continue;
    const primaryImg = metaImageUrl(p.gambar, true) || metaImageUrl(p.gambar, false);
    if (!primaryImg) continue;
    const extraImgs = (Array.isArray(p.galeri) ? p.galeri : [])
      .map(g => metaImageUrl(g, true))
      .filter(u => u && u !== primaryImg)
      .slice(0, 10);
    const harga = Math.round(Number(p.harga));
    const coret = Math.round(Number(p.hargaCoret) || 0);
    const hasSale = coret > harga;
    const price = (hasSale ? coret : harga) + ' IDR';
    const salePrice = hasSale ? (harga + ' IDR') : '';
    const brand = String(p.id).startsWith('tfs-') ? 'Toko Fitness Surabaya' : brandDefault;
    const link = SITE + '/?produk=' + encodeURIComponent(p.id) + '#katalog';
    const desc = (p.deskripsi || p.nama || '').slice(0, 4900);
    const title = String(p.nama || '').slice(0, 150);
    rows.push([
      p.id,
      title,
      desc,
      'in stock',
      'new',
      price,
      salePrice,
      link,
      primaryImg,
      extraImgs.join(','),
      brand
    ].map(csvCell).join(','));
  }
  return rows.join('\r\n') + '\r\n';
}

const metaCsv = buildMetaCatalogCsv();
fs.writeFileSync(path.join(PUBLIC, 'katalog-meta.csv'), metaCsv, 'utf8');

const panel = JSON.parse(fs.readFileSync(path.join(ROOT,'server','panel-template.json'),'utf8')).html;
if (!panel.includes('<!--SERVER_CONTEXT-->')) throw new Error('Missing secure panel context');
if (Buffer.byteLength(panel) > 4*1024*1024) throw new Error('Panel too large for Vercel Function response');
console.log('Storefront + katalog-meta.csv built in public/. Admin stays behind server authentication.');
