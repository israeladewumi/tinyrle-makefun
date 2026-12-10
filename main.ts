const fs = require('fs');
const name = fs.readdirSync('/input')[0];
const text = fs.readFileSync('/input/' + name, 'utf8');
const lines = text.split('\n').slice(1);
const encoded = lines.map((line) => line.replace(/(.)\1*/g, (m) => m.length + m[0]));
fs.writeFileSync('/output/' + name.replace('.in', '.out'), encoded.join('\n'));
