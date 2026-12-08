import * as THREE from 'three'

// Rectángulo con esquinas redondeadas, centrado en el origen.
export function roundedRect(w, h, r) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

// Las geometrías de three dejan los UV en coordenadas del shape; los llevamos a 0..1
// para que una textura (tarjeta, pantalla) cubra exactamente el rectángulo.
export function fitUVs(geometry, w, h) {
  const pos = geometry.attributes.position
  const uv = geometry.attributes.uv
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5)
  }
  uv.needsUpdate = true
  return geometry
}

// Acerca `actual` a `destino` de forma suave e independiente de los fps.
export const damp = (actual, destino, velocidad, dt) => actual + (destino - actual) * (1 - Math.exp(-velocidad * dt))
