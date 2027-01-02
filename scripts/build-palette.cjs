const fs = require('node:fs');
const path = require('node:path');
const tokens = require('../palette/sources.json');
const roles = require('../palette/roles.json');
const check = process.argv.includes('--check');
function emit(file, content) {
  const target = path.resolve(__dirname, '../palette', file);
  if (check) {
    if (fs.readFileSync(target, 'utf8') !== content) throw Error('Run npm run build:palette');
  } else fs.writeFileSync(target, content);
}
const csw = {};
let sass = '// Generated from palette/sources.json and roles.json.\n';
for (const [key, {value}] of Object.entries(tokens)) {
  if (!/^#[0-9A-F]{6}([0-9A-F]{2})?$/.test(value)) throw Error(key);
  sass += '$cds-' + key.replaceAll('/', '-') + ': ' + value + ';\n';
}
for (const [name, key] of Object.entries(roles.csw)) {
  csw[name] = tokens[key].value;
  sass += '$cds-csw-' + name + ': $cds-' + key.replaceAll('/', '-') + ';\n';
}
emit('_colours.scss', sass);
emit('csw.json', JSON.stringify(csw, null, 2) + '\n');
