export function LevelHeader({ title, goal, moves, status }) {
  return (
    <div className="text-center">
      <h1 className="font-display text-3xl font-extrabold text-ocean-900 sm:text-4xl">{title}</h1>
      <p className="mt-2 text-ocean-800">
        Ayuda a Michi a cruzar con saltos inteligentes y llegar a la meta{' '}
        <span className="font-bold text-michi-rose">{goal}</span>.
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <span className="rounded-full bg-ocean-100 px-4 py-1.5 text-sm font-bold text-ocean-800">
          🎯 Meta: {goal}
        </span>
        <span className="rounded-full bg-amber-100 px-4 py-1.5 text-sm font-bold text-amber-700">
          👣 Movimientos: {moves}
        </span>
      </div>
      {status && (
        <p className="mt-4 text-base font-bold text-michi-emerald">{status}</p>
      )}
    </div>
  )
}
