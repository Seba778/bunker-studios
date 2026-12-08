// Una línea de texto muy grande que cruza la pantalla de lado a lado, despacio y sin fin.
// Se pausa al pasar el cursor y queda quieta con "reducir movimiento" (ver Board.css).
function Marquee({ texto }) {
  const copias = [0, 1, 2, 3]
  return (
    <div className="marquee" role="marquee" aria-label={texto}>
      <div className="marquee-track" aria-hidden="true">
        {copias.map((i) => (
          <span key={i}>{texto}</span>
        ))}
      </div>
    </div>
  )
}

export default Marquee
