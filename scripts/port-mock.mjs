// Port the static design mock (design/mock) into the Next.js App Router site (src/app).
//
//   node scripts/port-mock.mjs
//
// The mock is the design source: header, menu, footer and action bar come from the homepage
// fragment (design/mock/index.html), every page body from the built pages (design/mock/*.html).
// The script writes:
//   src/components/site/{Header,MobileMenu,Footer,ActionBar}.tsx   shared chrome
//   src/app/<route>/page.tsx                                         one page per mock page
//   src/styles/{site,pages}.css                                      the mock stylesheets
//   public/js/p/<page>.js                                            the page's scripts, in mock order
//   public/{img,vid}                                                 the mock's images and videos
// Internal links are rewritten from mock file names to the site's routes (ROUTES below).
// Generated files carry a header comment; re-running the script overwrites them.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { parseDocument } from 'htmlparser2';

const ROOT = new URL('..', import.meta.url).pathname;
const MOCK = join(ROOT, 'design/mock');
const GEN = '// Generated from design/mock by scripts/port-mock.mjs. Edit the mock and re-run, or edit here and stop re-running.\n';

// mock file (without .html) -> site route. Existing URLs of the site are kept; see next.config.mjs for redirects.
export const ROUTES = {
  index: '/',
  bouw: '/bouw',
  verbouwing: '/bouw/renovatie-verbouwing',
  'aanbouw-en-opbouw': '/bouw/aanbouw-uitbouw',
  badkamers: '/bouw/badkamerrenovatie',
  afbouw: '/bouw/afbouw',
  interieur: '/interieur',
  maatwerkkasten: '/interieur/maatwerkkasten',
  wandmeubels: '/interieur/wandmeubels',
  'complete-interieurs': '/interieur/complete-interieurs',
  nieuwbouw: '/nieuwbouw',
  werkwijze: '/werkwijze',
  projecten: '/projecten',
  'project-badkamer-bovenwoning': '/projecten/badkamer-bovenwoning',
  'project-inloopkast-zolder': '/projecten/inloopkast-zolder',
  'project-kastenwand-werkplek': '/projecten/kastenwand-werkplek',
  'project-open-benedenverdieping': '/projecten/open-benedenverdieping',
  'project-uitbouw-lichtstraat': '/projecten/uitbouw-lichtstraat',
  kennisbank: '/kennisbank',
  'kennisbank-dragende-muur': '/kennisbank/dragende-muur',
  'kennisbank-maatwerk-of-standaard': '/kennisbank/maatwerk-of-standaard',
  'kennisbank-vergunning-aanbouw': '/kennisbank/vergunning-aanbouw',
  'over-ons': '/over-ons',
  contact: '/contact',
  aanvraag: '/start-uw-project',
  'mijn-nederdam': '/mijn-nederdam',
  privacy: '/privacy',
  voorwaarden: '/algemene-voorwaarden',
};

/* ---------------- link and asset rewriting ---------------- */
function rewriteUrl(v) {
  const m = v.match(/^([a-z0-9-]+)\.html(#.*)?$/);
  if (m) {
    const r = ROUTES[m[1]];
    if (!r) throw new Error('no route for ' + v);
    return r + (m[2] || '');
  }
  if (/^(img|vid|css|js)\//.test(v)) return '/' + v;
  return v;
}
const rewriteSrcset = v => v.split(',').map(s => { const t = s.trim(); return t ? '/' + t.replace(/^\//, '') : t; }).join(', ');

/* ---------------- HTML -> JSX ---------------- */
const ATTR = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength',
  minlength: 'minLength', autocomplete: 'autoComplete', autofocus: 'autoFocus', inputmode: 'inputMode',
  enterkeyhint: 'enterKeyHint', novalidate: 'noValidate', colspan: 'colSpan', rowspan: 'rowSpan',
  datetime: 'dateTime', srcset: 'srcSet', crossorigin: 'crossOrigin', referrerpolicy: 'referrerPolicy',
  autoplay: 'autoPlay', playsinline: 'playsInline', fetchpriority: 'fetchPriority', allowfullscreen: 'allowFullScreen',
  'accept-charset': 'acceptCharset', 'http-equiv': 'httpEquiv', spellcheck: 'spellCheck', charset: 'charSet',
  contenteditable: 'contentEditable', 'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace', formnovalidate: 'formNoValidate',
  enctype: 'encType', hreflang: 'hrefLang', 'xmlns:xlink': null,
};
const BOOL = new Set(['hidden', 'disabled', 'required', 'noValidate', 'autoPlay', 'muted', 'loop', 'playsInline', 'open',
  'multiple', 'readOnly', 'autoFocus', 'defer', 'async', 'inert', 'allowFullScreen', 'formNoValidate', 'reversed']);
// Attributes React types as numbers.
const NUM = new Set(['rows', 'cols', 'size', 'span', 'maxLength', 'minLength', 'aria-valuemin', 'aria-valuemax', 'aria-valuenow',
  'aria-level', 'aria-posinset', 'aria-setsize', 'aria-colcount', 'aria-rowcount', 'aria-colindex', 'aria-rowindex']);
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const NOWS = new Set(['table', 'thead', 'tbody', 'tfoot', 'tr', 'colgroup', 'select', 'optgroup', 'html', 'head']);
const camel = s => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function styleObj(css) {
  const parts = [];
  for (const decl of css.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const k = decl.slice(0, i).trim(), v = decl.slice(i + 1).trim();
    if (!k) continue;
    const key = k.startsWith('--') ? k : k.startsWith('-') ? camel(k.slice(1)).replace(/^./, c => c.toUpperCase()) : camel(k);
    parts.push(`${JSON.stringify(key)}: ${JSON.stringify(v.replace(/url\((['"]?)(img|vid)\//g, 'url($1/$2/'))}`);
  }
  return `{{ ${parts.join(', ')} } as React.CSSProperties}`;
}
const attrVal = v => (/["\\&\n{}]/.test(v) ? `{${JSON.stringify(v)}}` : `"${v}"`);
const escText = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\{/g, '&#123;').replace(/\}/g, '&#125;');

/**
 * ctx.hook(el, name, value) may return a JSX attribute string to use instead of the default.
 * ctx.scripts collects inline <script> bodies (removed from the markup).
 */
function jsx(node, ctx, parent = null) {
  if (node.type === 'text') {
    if (parent && (parent.name === 'textarea' || parent.name === 'pre')) return escText(node.data);
    let t = node.data.replace(/\s+/g, ' ');
    if (t === ' ') return parent && NOWS.has(parent.name) ? '' : '{" "}';
    if (t.startsWith(' ') || t.endsWith(' ')) return `{${JSON.stringify(t)}}`;
    return escText(t);
  }
  if (node.type === 'comment' || node.type === 'directive') return '';
  if (node.type === 'script') {
    const body = node.children.map(c => c.data).join('');
    if (node.attribs.src) ctx.scripts.push({ src: node.attribs.src });
    else ctx.scripts.push({ code: body });
    return '';
  }
  if (node.type === 'style') {
    const css = node.children.map(c => c.data).join('');
    return `<style dangerouslySetInnerHTML={{ __html: ${JSON.stringify(css)} }} />`;
  }
  if (node.type !== 'tag') return (node.children || []).map(c => jsx(c, ctx, node)).join('');

  const name = node.name;
  const a = { ...node.attribs };
  const out = [];
  let children = node.children || [];

  if (name === 'textarea') {
    const txt = children.map(c => c.data || '').join('');
    if (txt) a.__default = txt;
    children = [];
  }
  if (name === 'select') {
    const opts = [];
    (function walk(n) { for (const c of n.children || []) { if (c.name === 'option') opts.push(c); else walk(c); } })(node);
    const sel = opts.find(o => 'selected' in o.attribs);
    if (sel) a.__selectDefault = sel.attribs.value ?? sel.children.map(c => c.data || '').join('');
  }

  for (let [k, v] of Object.entries(a)) {
    if (k === '__default') { out.push(`defaultValue=${attrVal(v)}`); continue; }
    if (k === '__selectDefault') { out.push(`defaultValue=${attrVal(v)}`); continue; }
    const hooked = ctx.hook && ctx.hook(node, k, v);
    if (hooked !== undefined) { if (hooked) out.push(hooked); continue; }
    if (k === 'selected' && name === 'option') continue;
    if (k === 'href' || k === 'src' || k === 'poster' || k === 'action') v = rewriteUrl(v);
    if (k === 'srcset' && !/^https?:/.test(v)) v = rewriteSrcset(v);
    if (k === 'style') { out.push(`style=${styleObj(v)}`); continue; }
    if (k === 'checked') { out.push('defaultChecked'); continue; }
    if (k === 'value' && name === 'input' && !/^(checkbox|radio|hidden|submit|button|reset)$/.test(a.type || 'text')) {
      out.push(`defaultValue=${attrVal(v)}`); continue;
    }
    let key = k in ATTR ? ATTR[k] : k;
    if (key === null) continue;
    if (!(k in ATTR) && /-/.test(k) && !/^(aria|data)-/.test(k)) key = camel(k);
    if (BOOL.has(key) && (v === '' || v.toLowerCase() === k)) { out.push(key); continue; }
    if (key === 'tabIndex' || NUM.has(key)) {
      if (v.trim() !== '' && !isNaN(Number(v))) { out.push(`${key}={${Number(v)}}`); continue; }
    }
    out.push(`${key}=${attrVal(v)}`);
  }
  const open = `<${name}${out.length ? ' ' + out.join(' ') : ''}`;
  if (VOID.has(name)) return open + ' />';
  const inner = children.map(c => jsx(c, ctx, node)).join('');
  if (!inner) return open + `></${name}>`;
  return `${open}>${inner}</${name}>`;
}

const parse = html => parseDocument(html, { lowerCaseAttributeNames: false, lowerCaseTags: false, recognizeSelfClosing: true, decodeEntities: true });
function find(node, pred) {
  if (pred(node)) return node;
  for (const c of node.children || []) { const r = find(c, pred); if (r) return r; }
  return null;
}
const cls = (n, c) => n.type === 'tag' && (' ' + (n.attribs.class || '') + ' ').includes(' ' + c + ' ');

/* ---------------- shared chrome from the homepage fragment ---------------- */
const indexHtml = readFileSync(join(MOCK, 'index.html'), 'utf8');
const indexDoc = parse(indexHtml);
const NAVKEYS = { '/nieuwbouw': 'nieuwbouw', '/werkwijze': 'werkwijze', '/projecten': 'projecten', '/over-ons': 'over-ons' };

function chrome(compName, el, props, hook) {
  const ctx = { scripts: [], hook };
  const body = jsx(el, ctx);
  return `${GEN}import type React from 'react';\n\nexport default function ${compName}(${props}) {\n  return (\n    ${body}\n  );\n}\n`;
}
const header = find(indexDoc, n => n.name === 'header' && cls(n, 'hd'));
const msheet = find(indexDoc, n => n.type === 'tag' && n.attribs.id === 'msheet');
const footer = find(indexDoc, n => n.name === 'footer');
const abar = find(indexDoc, n => n.type === 'tag' && n.attribs.id === 'abar');

// On the homepage these hrefs scroll to its own sections; on every other page they go to the matching route
// (the same mapping as sub_links() in design/mock/src/build.py).
const ANCHORS = { '#vragen': '/#vragen', '#intake': '/start-uw-project', '#project': '/projecten/open-benedenverdieping',
  '#werkwijze': '/werkwijze', '#projecten': '/projecten' };
const anchorHook = (el, k, v) => {
  if (k === 'href' && el.name === 'a' && ANCHORS[v]) return `href={home ? ${JSON.stringify(v)} : ${JSON.stringify(ANCHORS[v])}}`;
  return undefined;
};
const headerHook = (el, k, v) => {
  const a = anchorHook(el, k, v);
  if (a !== undefined) return a;
  if (k === 'class' && el.name === 'button' && /nav-t--([bi])/.test(v)) {
    const key = v.includes('nav-t--b') ? 'bouw' : 'interieur';
    return `className={${JSON.stringify(v)} + (nav === ${JSON.stringify(key)} ? ' is-cur' : '')}`;
  }
  if (k === 'href' && el.name === 'a') {
    const r = rewriteUrl(v);
    // only the main nav links (inside nav.nav) carry aria-current
    let p = el.parent, inside = false;
    while (p) { if (p.name === 'nav' && cls(p, 'nav')) { inside = true; break; } p = p.parent; }
    if (inside && NAVKEYS[r]) return `href="${r}" aria-current={nav === ${JSON.stringify(NAVKEYS[r])} ? 'page' : undefined}`;
  }
  if (k === 'aria-current') return '';
  return undefined;
};

const COMP = join(ROOT, 'src/components/site');
mkdirSync(COMP, { recursive: true });
// Social links have no real account yet (docs/content-status.md: hidden until supplied).
for (const root of [footer, msheet]) {
  const soc = find(root, n => n.type === 'tag' && cls(n, 'soc'));
  if (soc) soc.parent.children = soc.parent.children.filter(c => c !== soc);
}
writeFileSync(join(COMP, 'Header.tsx'), chrome('Header', header, '{ nav, home = false }: { nav?: string; home?: boolean }', headerHook));
writeFileSync(join(COMP, 'MobileMenu.tsx'), chrome('MobileMenu', msheet, '{ home = false }: { home?: boolean }', anchorHook));
writeFileSync(join(COMP, 'Footer.tsx'), chrome('Footer', footer, '{ home = false }: { home?: boolean }', anchorHook));
writeFileSync(join(COMP, 'ActionBar.tsx'), chrome('ActionBar', abar, '{ home = false }: { home?: boolean }', anchorHook));


/* ---------------- production: the forms really send ---------------- */
// In the mock the intake and the contact form only show their thank-you state. Here the last step posts
// to /api/aanvraag; the thank-you shows only when the server says the message went out, otherwise the
// error names the phone number and email address.
const SEND = `function ndSend(f,kind,btn,box,ok){
  var fd=new FormData(f);fd.append('soort',kind);var html=btn.innerHTML;
  var fb='Versturen lukte niet. Bel Pouya op 06 44052905 of mail info@nederdambouw.nl, dan pakken we het direct op.';
  function end(){btn.disabled=false;btn.removeAttribute('aria-busy');btn.innerHTML=html}
  box.textContent='';btn.disabled=true;btn.setAttribute('aria-busy','true');btn.textContent='Versturen…';
  fetch('/api/aanvraag',{method:'POST',body:fd}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){end();if(r.ok&&j.ok)ok();else box.textContent=j.message||fb})},function(){end();box.textContent=fb})}
function ndErrBox(before,id){var p=document.createElement('p');p.className='err';p.id=id;p.setAttribute('role','alert');before.parentNode.insertBefore(p,before);return p}
`;
function sendForms(code) {
  const intake = "f.addEventListener('submit',function(e){e.preventDefault();if(!check(cur))return;show(cur+1,1)});";
  if (code.includes(intake)) {
    code = code.replace(intake, "var sendErr=ndErrBox(document.getElementById('i-nav'),'e-send');\n  f.addEventListener('submit',function(e){e.preventDefault();if(!check(cur))return;if(cur===2){ndSend(f,'intake',next,sendErr,function(){show(3,1)});return}show(cur+1,1)});");
    code = SEND + code;
  }
  const contact = "if(first){first.focus();return}\n    f.hidden=true;ok.hidden=false;ok.querySelector('h3').focus()});";
  if (code.includes(contact)) {
    code = code.replace(contact, "if(first){first.focus();return}\n    var sb=f.querySelector('button[type=submit]');ndSend(f,'contact',sb,f._err||(f._err=ndErrBox(sb,'ct-send')),function(){f.hidden=true;ok.hidden=false;ok.querySelector('h3').focus()})});");
    code = code.replace('/* Contact form (contact page): same checks as the intake, nothing is sent in this design. */', '/* Contact form (contact page): same checks as the intake, then it posts to /api/aanvraag. */');
    if (!code.startsWith(SEND)) code = SEND + code;
  }
  return code;
}

/* ---------------- pages ---------------- */
const pages = readdirSync(MOCK).filter(f => f.endsWith('.html') && !f.startsWith('_')).map(f => f.slice(0, -5));
const JSDIR = join(ROOT, 'public/js/p');
rmSync(JSDIR, { recursive: true, force: true });
mkdirSync(JSDIR, { recursive: true });
const jsFile = f => readFileSync(join(MOCK, f), 'utf8');
const wrap = code => `;(function(){\n${code}\n})();\n`;

function navOf(doc) {
  const cur = find(doc, n => n.type === 'tag' && n.name === 'a' && n.attribs['aria-current'] === 'page' && n.parent && find(header, () => false) === null);
  const hd = find(doc, n => n.name === 'header' && cls(n, 'hd'));
  if (!hd) return '';
  const a = find(hd, n => n.type === 'tag' && n.name === 'a' && n.attribs['aria-current'] === 'page');
  if (a) return NAVKEYS[rewriteUrl(a.attribs.href)] || '';
  const b = find(hd, n => n.type === 'tag' && n.name === 'button' && cls(n, 'is-cur'));
  if (b) return cls(b, 'nav-t--b') ? 'bouw' : 'interieur';
  void cur;
  return '';
}

const report = [];
for (const name of pages) {
  const route = ROUTES[name];
  if (!route) throw new Error('page without route: ' + name);
  const html = readFileSync(join(MOCK, name + '.html'), 'utf8');
  const doc = parse(html);
  let title, desc, bodyClass = '', noAbar, nav;
  const main = find(doc, n => n.name === 'main');
  const ctx = { scripts: [] };
  if (name === 'index') {
    title = 'Nederdam Bouw & Interieur | Verbouwen en interieur in één planning';
    desc = 'Wij verbouwen uw huis en maken tegelijk de kasten in onze eigen werkplaats in Barneveld. Pouya leidt het project en staat zelf op de bouw.';
    nav = '';
    noAbar = false;
  } else {
    title = find(doc, n => n.name === 'title').children[0].data;
    const d = find(doc, n => n.name === 'meta' && n.attribs.name === 'description');
    desc = d ? d.attribs.content : '';
    const body = find(doc, n => n.name === 'body');
    bodyClass = (body.attribs.class || '').trim().replace(/\s+/g, ' ');
    noAbar = !find(doc, n => n.type === 'tag' && n.attribs.id === 'abar');
    nav = navOf(doc);
  }
  const mainJsx = main.children.map(c => jsx(c, ctx, main)).join('');
  // page scripts, in the order the mock runs them: inline scripts in <main>, then the ones after it
  const all = [];
  for (const s of ctx.scripts) all.push(s.code);
  const tail = [];
  (function walk(n, after) {
    for (const c of n.children || []) {
      if (c === main) { after.v = true; continue; }
      if (after.v && c.type === 'script') tail.push(c);
      else walk(c, after);
    }
  })(doc, { v: false });
  for (const s of tail) {
    if (s.attribs.src) all.push(jsFile(s.attribs.src));
    else all.push(s.children.map(c => c.data).join(''));
  }
  const jsName = name === 'index' ? 'home' : name;
  if (all.length) writeFileSync(join(JSDIR, jsName + '.js'), '/* generated from design/mock by scripts/port-mock.mjs */\n' + all.map(c => wrap(sendForms(c))).join('\n'));

  const dir = join(ROOT, 'src/app', route === '/' ? '' : route);
  mkdirSync(dir, { recursive: true });
  const props = [
    `className=${JSON.stringify(bodyClass)}`,
    name === 'index' ? 'home' : '',
    nav ? `nav=${JSON.stringify(nav)}` : '',
    noAbar ? 'noAbar' : '',
    all.length ? `script="/js/p/${jsName}.js"` : '',
  ].filter(Boolean).join(' ');
  const file = `${GEN}import type React from 'react';
import type { Metadata } from 'next';
import Shell from '@/components/site/Shell';

export const metadata: Metadata = {
  title: { absolute: ${JSON.stringify(title)} },
  description: ${JSON.stringify(desc)},
  alternates: { canonical: ${JSON.stringify(route)} },
};

export default function Page() {
  return (
    <Shell ${props}>
      ${mainJsx}
    </Shell>
  );
}
`;
  writeFileSync(join(dir, 'page.tsx'), file);
  report.push(`${name.padEnd(34)} ${route}`);
}

/* ---------------- assets and styles ---------------- */
for (const d of ['img', 'vid']) { rmSync(join(ROOT, 'public', d), { recursive: true, force: true }); cpSync(join(MOCK, d), join(ROOT, 'public', d), { recursive: true }); }
mkdirSync(join(ROOT, 'src/styles'), { recursive: true });
for (const f of ['site.css', 'pages.css']) {
  const css = readFileSync(join(MOCK, 'css', f), 'utf8').replace(/url\((['"]?)(img|vid)\//g, 'url($1/$2/');
  writeFileSync(join(ROOT, 'src/styles', f), '/* generated from design/mock by scripts/port-mock.mjs */\n' + css);
}
// The shared behaviour alone (mobile menu, mega menu), for pages that are not in the mock (werkgebied, 404).
writeFileSync(join(ROOT, 'public/js/site.js'), '/* generated from design/mock by scripts/port-mock.mjs */\n' + wrap(jsFile('js/site.js')));
console.log(report.join('\n'));
console.log(`ported ${pages.length} pages`);
void existsSync; void dirname;
