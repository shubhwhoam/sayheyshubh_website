// One-time helper: points the footer's "Terms of Use" and "Cookie Policy" links at the right pages
// and adds a "Refund Policy" link. Safe to run more than once.
// Run from the project root:  node scripts/update-legal-links.js
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const skip = new Set(['terms.html', 'refund-policy.html', 'privacy-policy.html']);

const termsRe  = /<a\s+href="privacy-policy"([^>]*)>(\s*)Terms of Use(\s*)<\/a>/g;
const cookieRe = /<a\s+href="privacy-policy"([^>]*)>(\s*)Cookie Policy(\s*)<\/a>/g;

let changed = 0;
for (const file of fs.readdirSync(root).filter(f => f.endsWith('.html') && !skip.has(f))) {
  const p = path.join(root, file);
  const before = fs.readFileSync(p, 'utf8');
  let after = before
    .replace(termsRe,  '<a href="terms"$1>$2Terms of Use$3</a>\n<a href="refund-policy">Refund Policy</a>')
    .replace(cookieRe, '<a href="privacy-policy#cookies"$1>$2Cookie Policy$3</a>');
  if (after !== before) {
    fs.writeFileSync(p, after, 'utf8');
    changed++;
    console.log('updated', file);
  }
}
console.log(`\nDone. ${changed} page(s) updated.`);
