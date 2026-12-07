const fs = require('fs');
const c = fs.readFileSync('components/payments/MobileRechargeForm.js', 'utf8');
let b = 0, br = 0, p = 0, s = null, e = false;
for (let i = 0; i < c.length; i++) {
  const x = c[i];
  if (s) { if (e) { e = false } else if (x === '\\') e = true; else if (x === s) s = null; continue; }
  if (x === "'" || x === '"' || x === '`') { s = x; continue; }
  if (x === '{') b++; else if (x === '}') b--;
  else if (x === '[') br++; else if (x === ']') br--;
  else if (x === '(') p++; else if (x === ')') p--;
}
console.log('braces:' + b + ' brackets:' + br + ' parens:' + p);
