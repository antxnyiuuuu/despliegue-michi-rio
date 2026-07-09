import { NumberLineRiver } from '../organisms/NumberLineRiver'
import { ControlPanel } from '../organisms/ControlPanel'

export function GameLayout({ goal, moves, status, stones, playerPosition, jumps, onJump, disabled, frame = 0, onExit, backgroundImage, stoneImages = null, direction = 1, jumping = false }) {
  return (
    <main
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url('${backgroundImage}')` }}
    >
      {/* Overlay sutil */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Botón regreso */}
      <button
        type="button"
        onClick={onExit}
        className="absolute left-4 top-4 z-30 rounded-full bg-white/80 px-4 py-2 text-sm font-bold text-ocean-800 shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-white hover:shadow-lg hover:-translate-y-0.5"
      >
        ← Niveles
      </button>

      {/* HUD mínimo */}
      <div className="absolute right-4 top-4 z-30 flex gap-2">
        <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-bold text-ocean-800 shadow backdrop-blur-sm">
          🎯 {goal}
        </span>
        <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-bold text-ocean-800 shadow backdrop-blur-sm">
          👣 {moves}
        </span>
      </div>

      {/* Área del juego centrada */}
      <div className="relative z-20 flex flex-col items-center gap-6 px-4 sm:gap-8">
        {/* Piedras / río */}
        <NumberLineRiver
          stones={stones}
          playerPosition={playerPosition}
          goal={goal}
          frame={frame}
          stoneImages={stoneImages}
          direction={direction}
          jumping={jumping}
        />

        {/* Botones de salto */}
        <ControlPanel jumps={jumps} onJump={onJump} disabled={disabled} />

        {/* Status de victoria */}
        {status && (
          <div className="animate-bounce rounded-2xl bg-white/90 px-6 py-3 shadow-lg backdrop-blur-sm">
            <p className="font-display text-lg font-extrabold text-michi-emerald">{status}</p>
          </div>
        )}
      </div>

      {/* Monedas decorativas */}
      <img
        src="/moneda vector.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-12 z-10 h-14 w-auto opacity-80 float-soft"
      />
      <img
        src="/moneda vector.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-8 bottom-12 z-10 h-10 w-auto opacity-70 float-soft"
        style={{ animationDelay: '1.5s' }}
      />
    </main>
  )
}
