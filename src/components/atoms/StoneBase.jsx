export const MAYA_STONES = [
  '/mayas/piedra_maya1.png',
  '/mayas/piedra_maya2.png',
  '/mayas/piedra_maya3.png',
  '/mayas/piedra_maya4.png',
]

export const CENTROHISTORICO_STONES = [
  '/centrohistorico/piedra_centrohistorico1.svg',
  '/centrohistorico/piedra_centrohistorico2.svg',
  '/centrohistorico/piedra_centrohistorico3.svg',
  '/centrohistorico/piedra_centrohistorico4.svg',
]

export const ROMA_STONES = [
  '/roma/piedra_roma1.svg',
  '/roma/piedra_roma2.svg',
  '/roma/piedra_roma3.svg',
  '/roma/piedra_roma4.svg',
]

export const PARIS_STONES = [
  '/paris/piedra_paris1.svg',
  '/paris/piedra_paris2.svg',
  '/paris/piedra_paris3.svg',
  '/paris/piedra_paris4.svg',
]

export const EGIPTO_STONES = [
  '/egipto/piedra_egipto1.svg',
  '/egipto/piedra_egipto2.svg',
  '/egipto/piedra_egipto3.svg',
  '/egipto/piedra_egipto4.svg',
]

export const NASA_STONES = [
  '/nasa/piedra_nasa1.svg',
  '/nasa/piedra_nasa2.svg',
  '/nasa/piedra_nasa3.svg',
  '/nasa/piedra_nasa4.svg',
]

export const QUITO_STONES = [
  '/quito/piedra_quito1.svg',
  '/quito/piedra_quito2.svg',
  '/quito/piedra_quito3.svg',
  '/quito/piedra_quito4.svg',
]

export const TEMPLO_STONES = [
  '/templo/piedra_templo1.svg',
  '/templo/piedra_templo2.svg',
  '/templo/piedra_templo3.svg',
  '/templo/piedra_templo4.svg',
]

export const VIAROMANA_STONES = [
  '/viaromana/piedra_viaromana1.svg',
  '/viaromana/piedra_viaromana2.svg',
  '/viaromana/piedra_viaromana3.svg',
  '/viaromana/piedra_viaromana4.svg',
]

export const MISTERIO_STONES = [
  '/misterio/piedra_misterio1.svg',
  '/misterio/piedra_misterio2.svg',
  '/misterio/piedra_misterio3.svg',
  '/misterio/piedra_misterio4.svg',
]

export function StoneBase({ children, active = false, goal = false, stoneImages = null }) {
  const stoneImg = stoneImages
    ? stoneImages[Math.abs(Number(children) || 0) % stoneImages.length]
    : null

  const activeScale = active ? 'scale-115' : 'hover:scale-105'
  const glowClass = active
    ? 'drop-shadow-[0_0_24px_rgba(245,158,11,0.8)]'
    : goal
      ? 'drop-shadow-[0_0_20px_rgba(244,63,94,0.7)]'
      : 'drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)]'

  if (stoneImg) {
    return (
      <div className={`relative flex h-24 w-24 items-center justify-center transition-all duration-300 sm:h-28 sm:w-28 ${activeScale} ${glowClass}`}>
        <img
          src={stoneImg}
          alt=""
          className="absolute inset-0 h-full w-full object-contain"
        />
        {/* Número grande y visible */}
        <span
          className={`relative z-10 font-display text-4xl font-extrabold sm:text-5xl ${
            active
              ? 'text-michi-gold-light drop-shadow-[0_3px_6px_rgba(0,0,0,0.9)]'
              : goal
                ? 'text-michi-rose drop-shadow-[0_3px_6px_rgba(0,0,0,0.9)]'
                : 'text-white drop-shadow-[0_3px_6px_rgba(0,0,0,0.7)]'
          }`}
        >
          {children}
        </span>
        {/* Borde dorado brillante para activa */}
        {active && (
          <div className="absolute inset-1 rounded-2xl border-4 border-michi-gold-light/90 shadow-[inset_0_0_12px_rgba(245,158,11,0.3)]" />
        )}
        {/* Borde rosa pulsante para meta */}
        {goal && !active && (
          <div className="absolute inset-1 rounded-2xl border-4 border-michi-rose/80 animate-pulse" />
        )}
      </div>
    )
  }

  // Fallback: círculos grandes sin imagen
  const base =
    'flex h-24 w-24 items-center justify-center rounded-full border-3 font-display text-3xl font-extrabold transition-all duration-300 sm:h-28 sm:w-28 sm:text-4xl'
  const styles = active
    ? 'border-michi-gold-light bg-michi-gold text-white shadow-[0_10px_24px_rgba(245,158,11,0.5)] scale-115'
    : goal
      ? 'border-michi-rose bg-michi-rose text-white shadow-[0_8px_20px_rgba(244,63,94,0.5)] animate-pulse'
      : 'border-ocean-200 bg-white/90 text-ocean-900 shadow-md hover:scale-105'
  return <div className={`${base} ${styles}`}>{children}</div>
}
