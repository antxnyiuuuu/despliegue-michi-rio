const BUTTON_COLORS = [
  'bg-emerald-500 shadow-[0_8px_0_#047857] hover:bg-emerald-400 active:shadow-[0_3px_0_#047857]',
  'bg-blue-500 shadow-[0_8px_0_#1e40af] hover:bg-blue-400 active:shadow-[0_3px_0_#1e40af]',
  'bg-rose-500 shadow-[0_8px_0_#9f1239] hover:bg-rose-400 active:shadow-[0_3px_0_#9f1239]',
  'bg-amber-500 shadow-[0_8px_0_#b45309] hover:bg-amber-400 active:shadow-[0_3px_0_#b45309]',
  'bg-purple-500 shadow-[0_8px_0_#6b21a8] hover:bg-purple-400 active:shadow-[0_3px_0_#6b21a8]',
]

export function JumpButton({ label, onClick, disabled = false, colorIndex = 0 }) {
  const color = BUTTON_COLORS[colorIndex % BUTTON_COLORS.length]

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex h-20 min-w-[120px] items-center justify-center rounded-3xl border-3 border-white/80 px-6 font-display text-2xl font-extrabold text-white transition-all duration-150 active:translate-y-1 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-[0_8px_0_#94a3b8] disabled:border-slate-200 sm:h-24 sm:min-w-[140px] sm:text-3xl ${disabled ? '' : color}`}
    >
      {label}
    </button>
  )
}
