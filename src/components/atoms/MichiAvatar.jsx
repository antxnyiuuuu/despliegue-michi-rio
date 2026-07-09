const FRAMES = [
  '/gato-f-1.png',
  '/gato-f-1-2.png',
  '/gato-f-2.png',
  '/gato-f-3.png',
  '/gato-f-4.png',
]

export function MichiAvatar({ className = '', style = {}, animated = false, frame = 0, direction = 1, jumping = false }) {
  const src = FRAMES[frame] || '/cat_avatar.png'

  // direction: 1 = derecha (normal), -1 = izquierda (espejo)
  const flipStyle = direction < 0 ? { transform: 'scaleX(-1)' } : {}
  const jumpClass = jumping ? 'cat-jump' : ''
  const bobClass = animated && !jumping ? 'cat-bob' : ''

  return (
    <div className={jumpClass} style={flipStyle}>
      <img
        src={src}
        alt="Michi"
        aria-label="Michi"
        className={`select-none drop-shadow-[0_8px_12px_rgba(0,150,167,0.35)] ${bobClass} ${className}`}
        style={{ width: 130, height: 'auto', imageRendering: 'auto', ...style }}
      />
    </div>
  )
}
