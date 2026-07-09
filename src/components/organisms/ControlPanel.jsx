import { JumpButton } from '../molecules/JumpButton'

export function ControlPanel({ jumps, onJump, disabled }) {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {jumps.map((jump, index) => (
        <JumpButton
          key={jump.label}
          label={jump.label}
          onClick={() => onJump(jump)}
          disabled={disabled}
          colorIndex={index}
        />
      ))}
    </div>
  )
}
