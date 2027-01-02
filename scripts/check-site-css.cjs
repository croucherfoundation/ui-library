// Run with the two app roots and their original UI checkouts, in that order.
const assert = require('node:assert/strict');
const path = require('node:path');
const [cms, csw, foundationStyles, weekStyles] = process.argv.slice(2);
assert(weekStyles, 'Expected CMS_ROOT CSW_ROOT CMS_ORIGINAL_UI CSW_ORIGINAL_UI');
for (const [app, original, science] of [[cms, foundationStyles, false], [csw, weekStyles, true]]) {
  const sass = require(require.resolve('sass', { paths: [path.resolve(app)] }));
  function compile(root, week) {
    const entry = (week ? '$cds-csw-site: true; ' : '') + '@import "main"; @import "search/panel";';
    return sass.compileString(entry, {loadPaths: [path.resolve(root)], logger: sass.Logger.silent}).css;
  }
  const expected = compile(original, false);
  const actual = compile(path.join(__dirname, '..'), science);
  const name = science ? 'Science Week' : 'CMS';
  assert(actual === expected, name + ' CSS differs from its production pin');
  console.log(name + ' CSS matches');
}
