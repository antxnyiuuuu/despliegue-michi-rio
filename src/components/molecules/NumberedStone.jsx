import { StoneBase } from '../atoms/StoneBase'

export function NumberedStone({ value, active = false, goal = false, stoneImages = null }) {
  return (
    <StoneBase active={active} goal={goal} stoneImages={stoneImages}>
      {value}
    </StoneBase>
  )
}
