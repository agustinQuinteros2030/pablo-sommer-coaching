import { writeFile } from 'node:fs/promises'

import {
  createCanvas,
  GlobalFonts,
  loadImage,
} from '@napi-rs/canvas'

// Registrar tipografía Anton
GlobalFonts.registerFromPath(
  'node_modules/@fontsource/anton/files/anton-latin-400-normal.woff',
  'Anton',
)

// Dimensiones de la portada
const canvas = createCanvas(1200, 630)

const ctx = canvas.getContext('2d')

// Cargar imágenes
const photo = await loadImage(
  'src/assets/photos/pablo-barra.jpg',
)

const logo = await loadImage(
  'public/ps.svg',
)

// Fondo
ctx.fillStyle = '#090909'

ctx.fillRect(0, 0, 1200, 630)

// Fotografía de competición
ctx.drawImage(
  photo,
  250,
  0,
  1200,
  800,
)

// Degradado horizontal
const shade = ctx.createLinearGradient(
  250,
  0,
  1050,
  0,
)

shade.addColorStop(0, '#090909')
shade.addColorStop(0.38, '#090909ea')
shade.addColorStop(0.72, '#09090922')
shade.addColorStop(1, '#09090944')

ctx.fillStyle = shade

ctx.fillRect(
  250,
  0,
  950,
  630,
)

// Logo
ctx.drawImage(
  logo,
  58,
  46,
  78,
  78,
)

// Encabezado
ctx.fillStyle = '#ffffff'

ctx.font = '28px Anton'

ctx.fillText(
  'ENTRENAMIENTO ONLINE',
  154,
  98,
)

// Nombre
ctx.font = '158px Anton'

ctx.fillText(
  'PABLO',
  64,
  312,
)

// Apellido
ctx.fillStyle = '#ff3946'

ctx.fillText(
  'SOMMER',
  64,
  486,
)

// Disciplinas
ctx.font = '34px Anton'

ctx.fillStyle = '#ffffff'

ctx.fillText(
  'POWERLIFTING  /  STREETLIFTING',
  68,
  565,
)

// Exportar imagen
await writeFile(
  'public/portada.jpg',
  canvas.toBuffer('image/jpeg', 90),
)

console.log('Portada generada correctamente.')