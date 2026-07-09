export class Player {
  constructor(position = 4, moves = 0) {
    this.position = position
    this.moves = moves
  }
}

export class Level {
  constructor({ start, goal, jumps }) {
    this.start = start
    this.goal = goal
    this.jumps = jumps
  }
}

export class Jump {
  constructor(value, label) {
    this.value = value
    this.label = label
  }
}
