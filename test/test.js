// Comprobaciones del motor de cálculo: node test/test.js
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const src = html.split('<script>\n{')[1].split('if (typeof document')[0] + '}';
const m = { exports: {} }; new Function('module', '{' + src)(m);
const { search, infinite } = m.exports;
const base = { nx: 30, ny: 30, nr: 20, ns: 50, dmin: 0.5, meth: 'b', q: 0, ru: 0, kh: 0 };
let ok = true;
const check = (name, v, lo, hi) => { const pass = v >= lo && v <= hi; ok = ok && pass; console.log(`${pass ? 'OK ' : 'MAL'} ${name}: ${v.toFixed(3)} (esperado ${lo}–${hi})`); };
// ACADS 1(a): talud 2H:1V, H=10, c=3, phi=19.6, gamma=20, estrato firme 5 m bajo el pie. Referencia ≈ 0,99–1,00 (Bishop)
let r = search({ ...base, H: 10, beta: Math.atan(0.5) * 180 / Math.PI, D: 5, g: 20, c: 3, phi: 19.6 });
check('ACADS 1(a) Bishop', r.best.b.B, 0.96, 1.04);
check('ACADS 1(a) Fellenius <= Bishop', r.best.f.F, 0.85, r.best.b.B + 1e-9);
// Talud infinito seco c'=0: FS = tan phi / tan beta
const inf = infinite({ beta: 30, z: 3, m: 0, g: 19, c: 0, phi: 35, kh: 0 });
check('Talud infinito', inf.FS, Math.tan(35*Math.PI/180)/Math.tan(30*Math.PI/180) - 1e-9, Math.tan(35*Math.PI/180)/Math.tan(30*Math.PI/180) + 1e-9);
// Sismo y presión intersticial bajan el FS
const p0 = { ...base, H: 10, beta: 33.7, D: 5, g: 19, c: 10, phi: 28 };
const f0 = search(p0).best.b.B, f1 = search({ ...p0, ru: 0.3 }).best.b.B, f2 = search({ ...p0, kh: 0.1 }).best.b.B;
console.log(`Ejemplo por defecto: FS=${f0.toFixed(3)}, ru=0,3: ${f1.toFixed(3)}, kh=0,1: ${f2.toFixed(3)}`);
ok = ok && f1 < f0 && f2 < f0;
process.exit(ok ? 0 : 1);
