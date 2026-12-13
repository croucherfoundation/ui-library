const fs = require('node:fs');
const path = require('node:path');
const rules = require('../links/rules.cjs');
const property = value => value.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`);
function css(entries, indent = '') {
  return Object.entries(entries).map(([selector, values]) => {
    const body = selector.startsWith('@')
      ? css(values, indent + '  ')
      : Object.entries(values).map(([key, value]) => `${indent}  ${property(key)}: ${value};`).join('\n');
    return `${indent}${selector} {\n${body}\n${indent}}`;
  }).join('\n\n');
}
const output = '// Generated from links/rules.cjs. Do not edit by hand.\n' + css(rules) + '\n';
const target = path.join(__dirname, '../_croucher/_content-links.scss');
if (process.argv.includes('--check')) {
  if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== output) {
    throw new Error('Run npm run build:links to refresh the shared stylesheet.');
  }
} else fs.writeFileSync(target, output);

// A scoped adapter for legacy HTML whose anchors are not React components.
function linkMixin(kind) {
  const target = 'a.c-' + kind + '-link';
  const select = (entries) => {
    const result = {};
    for (const [selector, values] of Object.entries(entries)) {
      if (selector.startsWith('@')) {
        const nested = select(values);
        if (Object.keys(nested).length) result[selector] = nested;
        continue;
      }
      const key = selector.split(', ').filter(s => s.startsWith(target))
        .map(s => s.replace(target, '&')).join(', ');
      if (key) result[key] = { ...result[key], ...values };
    }
    return result;
  };
  // Only opt into priority inside components with legacy !important declarations.
  const declarations = css(select(rules), '  ').replace(
    /^( +(?:color|font-weight|text-decoration-line): [^;]+);$/gm, '$1#{$priority};'
  );
  return `@mixin croucher-${kind}-link($priority: null) {\n${declarations}\n}\n`;
}
const mixin = '// Generated from links/rules.cjs. Do not edit by hand.\n' +
  linkMixin('body') + '\n' + linkMixin('heading');
const mixinTarget = path.join(__dirname, '../_croucher/_content-link-mixins.scss');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(mixinTarget, 'utf8') !== mixin) throw new Error('Refresh content-link mixins.');
} else fs.writeFileSync(mixinTarget, mixin);
