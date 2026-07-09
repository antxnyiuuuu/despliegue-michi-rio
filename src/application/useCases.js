export function executeJumpUseCase(player, jump) {
  return {
    position: player.position + jump.value,
    moves: player.moves + 1,
  }
}

export function checkWinConditionUseCase(player, level) {
  return player.position === level.goal
}

export function checkOptimizationUseCase(player, level) {
  const optimalMoves = Math.abs(level.goal - level.start)
  return player.moves <= optimalMoves
}
