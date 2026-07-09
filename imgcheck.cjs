const fs = require('fs')
const f = [
  'background-start.png',
  'btn-inicio.png',
  'cat_avatar.png',
  'moneda vector.png',
  'gato-f-1.png',
  'gato-f-2.png',
  'gato-f-3.png',
  'gato-f-4.png',
  'gato-f-1-2.png',
  'tipografia.png',
]
for (const n of f) {
  const b = fs.readFileSync('public/' + n)
  const w = b.readUInt32BE(16)
  const h = b.readUInt32BE(20)
  console.log(n, w + 'x' + h)
}
