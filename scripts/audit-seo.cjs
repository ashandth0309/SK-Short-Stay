/* eslint-disable @typescript-eslint/no-require-imports */
/* Read-only SEO audit of the actual Next.js static export. */
const fs = require('node:fs');
const path = require('node:path');
const out = path.resolve('out');
const canonical = 'https://skshortstays.lk/';
const mode = process.argv[2];
if (!['--preview', '--production'].includes(mode)) { console.error('Usage: node scripts/audit-seo.cjs --preview OR --production'); process.exit(2); }
const production = mode === '--production';
let passed=0, failed=0;
function check(label, ok) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`);

  if (ok) {
    passed++;
  } else {
    failed++;
  }
}
function read(file) { return fs.readFileSync(path.join(out,file),'utf8'); }
function attrs(tag) { return Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(m=>[m[1].toLowerCase(),m[2]??m[3]??m[4]])); }
function assetExists(url) { try { const u=new URL(url,canonical); return u.origin===new URL(canonical).origin && fs.existsSync(path.join(out,decodeURIComponent(u.pathname).replace(/^\//,''))); } catch {return false;} }
try {
  const html=read('index.html'), robots=read('robots.txt'), sitemap=read('sitemap.xml');
  const meta=[...html.matchAll(/<meta\b[^>]*>/gi)].map(m=>attrs(m[0]));
  const links=[...html.matchAll(/<link\b[^>]*>/gi)].map(m=>attrs(m[0]));
  const contents=(name)=>meta.filter(a=>a.name===name||a.property===name).map(a=>a.content||'');
  const canon=links.filter(a=>a.rel==='canonical');
  check(
  'Exactly one official canonical',
  canon.length === 1 &&
  /^https:\/\/skshortstays\.lk\/?$/.test(canon[0].href)
);
  check('One H1',([...html.matchAll(/<h1(?:\s|>)/gi)]).length===1);
  check('Brand and location in title',/<title>[^<]*SK Short Stays[^<]*Wellawatte[^<]*Colombo 06[^<]*<\/title>/i.test(html));
  check('Accurate meta description',contents('description').length===1&&/two-bedroom/i.test(contents('description')[0])&&!/wi-fi|up to (?:4|four) guests/i.test(contents('description')[0]));
  for(const name of ['robots','googlebot']) {const tags=contents(name);check(`${name} ${production?'indexable':'noindex'}`,tags.length===1 && (production ? !/\bnoindex\b/i.test(tags[0])&&/\bindex\b/i.test(tags[0]) : /\bnoindex\b/i.test(tags[0])));}
  check('Open Graph image exists',contents('og:image').some(assetExists));
  check('Social preview image exists',contents('twitter:image').some(assetExists));
  const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m=>attrs(m[1]).type==='application/ld+json');
  const data=scripts.length===1?JSON.parse(scripts[0][2]):{};
  const graph=data['@graph']??[];
  const accommodation=graph.find(n=>n['@type']==='Accommodation');
  check('One JSON-LD graph with website, organization, page and accommodation',scripts.length===1&&['WebSite','Organization','WebPage','Accommodation'].every(type=>graph.filter(n=>n['@type']===type).length===1));
  check('Property facts accurate',accommodation?.floorSize?.value===107&&accommodation?.occupancy===undefined&&accommodation?.numberOfBedrooms===2&&accommodation?.numberOfBathroomsTotal===1&&accommodation?.address?.postalCode==='00600');
  check('Schema images exist',accommodation?.image?.length===7&&accommodation.image.every(assetExists));
  check('No unsupported schema Wi-Fi, reviews or obsolete route URLs',!/(wi-fi|aggregateRating|"review"|\/the-stay)/i.test(JSON.stringify(data)));
  const imgs=[...html.matchAll(/<img\b[^>]*>/gi)].map(m=>attrs(m[0]));
  const meaningful=imgs.filter(i=>i.src?.includes('/sk-property/')&&!i.src.includes('/logo.webp'));
  check('All static images have an ALT attribute',imgs.length>0&&imgs.every(i=>Object.hasOwn(i,'alt')));
  check('All meaningful property images have ALT text and files',meaningful.length>=7&&meaningful.every(i=>i.alt?.trim()&&assetExists(i.src)));
  check('No temporary test WhatsApp number',!html.includes('94755193884'));
  check('Official WhatsApp and Booking.com links present',html.includes('94777956449')&&html.includes('https://www.booking.com/hotel/lk/sk-short-stays.en-gb.html'));
  check('Robots permits crawling for meta directives',/Allow:\s*\//i.test(robots)&&!/Disallow:\s*\/(?:\s|$)/i.test(robots));
  const locs=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  check('Sitemap matches build mode',production?locs.length===1&&locs[0]===canonical:locs.length===0);
  check('Sitemap advertisement matches build mode',production?robots.includes(canonical+'sitemap.xml'):!/^Sitemap:/mi.test(robots));
  if(production)check('Seven sitemap images',([...sitemap.matchAll(/<image:loc>/g)]).length===7);
  const headers=read('_headers');check('No conflicting hosting noindex header',!/^\s*X-Robots-Tag\s*:\s*.*noindex/im.test(headers));
  check('Static export includes Cloudflare configuration',fs.existsSync(path.join(out,'_redirects'))&&fs.existsSync(path.join(out,'_headers')));
  console.log(`\nSEO export audit: ${passed} passed, ${failed} failed (${mode.slice(2)}).`);
  console.log('This checks exported files, not live Google indexing, rich-result eligibility or Lighthouse scores.');
  process.exitCode=failed?1:0;
} catch(e) { console.error('Audit could not complete:',e.message);process.exitCode=1; }
