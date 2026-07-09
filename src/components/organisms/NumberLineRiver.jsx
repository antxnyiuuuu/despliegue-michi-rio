import { NumberedStone } from '../molecules/NumberedStone'
import { MichiAvatar } from '../atoms/MichiAvatar'

export function NumberLineRiver({ stones, playerPosition, goal, frame = 0, stoneImages = null, direction = 1, jumping = false }) {
  return (
    <div className="relative py-6">
      <div className="relative flex flex-wrap items-end justify-center gap-8 sm:gap-12">
        {stones.map((value) => (
          <div key={value} className="relative flex flex-col items-center">
            {/* Michi encima de la piedra activa */}
            {playerPosition === value && (
              <div className="absolute -top-28 z-10 sm:-top-32">
                <MichiAvatar
                  animated
                  frame={frame}
                  direction={direction}
                  jumping={jumping}
                />
              </div>
            )}
            <NumberedStone
              value={value}
              active={playerPosition === value}
              goal={value === goal}
              stoneImages={stoneImages}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
