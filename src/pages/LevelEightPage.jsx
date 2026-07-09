import { useEffect, useMemo, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { executeJumpUseCase, checkWinConditionUseCase, checkOptimizationUseCase } from '../application/useCases'
import { Jump, Level, Player } from '../domain/player'
import { GameLayout } from '../components/templates/GameLayout'
import { TEMPLO_STONES } from '../components/atoms/StoneBase'

const WALK_FRAMES = [0, 1, 0]

export function LevelEightPage() {
  const navigate = useNavigate()

  const level = useMemo(
    () =>
      new Level({
        start: 1,
        goal: 13,
        jumps: [new Jump(3, '+3'), new Jump(4, '+4'), new Jump(5, '+5'), new Jump(-2, '-2'), new Jump(-4, '-4')],
      }),
    [],
  )

  const [player, setPlayer] = useState(new Player(level.start, 0))
  const [status, setStatus] = useState('')
  const [frame, setFrame] = useState(0)
  const [direction, setDirection] = useState(1)
  const [jumping, setJumping] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setFrame((f) => (f + 1) % WALK_FRAMES.length)
    }, 350)
    return () => clearInterval(id)
  }, [])

  const handleJump = useCallback((jump) => {
    const nextPos = player.position + jump.value
    if (nextPos < 1 || nextPos > 13) return

    setDirection(jump.value >= 0 ? 1 : -1)
    setJumping(true)
    setTimeout(() => setJumping(false), 450)

    const nextState = executeJumpUseCase(player, jump)
    const nextPlayer = new Player(nextState.position, nextState.moves)
    setPlayer(nextPlayer)

    if (checkWinConditionUseCase(nextPlayer, level)) {
      const optimized = checkOptimizationUseCase(nextPlayer, level)
      setStatus(optimized ? '¡Lo lograste en un camino eficiente! 🌟' : '¡Lo lograste! 🎉')
      setTimeout(() => {
        localStorage.setItem('maxLevel', Math.max(Number(localStorage.getItem('maxLevel') || 1), 9).toString())
        navigate('/niveles')
      }, 1800)
      return
    }

    setStatus('')
  }, [player, level, navigate])

  const stones = Array.from({ length: 13 }, (_, i) => i + 1)

  return (
    <GameLayout
      goal={level.goal}
      moves={player.moves}
      status={status}
      stones={stones}
      playerPosition={player.position}
      jumps={level.jumps}
      onJump={handleJump}
      onExit={() => navigate('/niveles')}
      disabled={player.position === level.goal}
      frame={WALK_FRAMES[frame]}
      backgroundImage="/suelochichen.png"
      stoneImages={TEMPLO_STONES}
      direction={direction}
      jumping={jumping}
    />
  )
}
