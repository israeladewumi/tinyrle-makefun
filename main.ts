const fs = require('fs');
const name = fs.readdirSync('/input')[0];
const text = fs.readFileSync('/input/' + name, 'utf8');
const body = text.replace(/.*\n/, '');
const encoded = body.replace(/(.)\1*/g, (m) => m.length + m[0]);
fs.writeFileSync('/output/' + name.replace('.in', '.out'), encoded);
