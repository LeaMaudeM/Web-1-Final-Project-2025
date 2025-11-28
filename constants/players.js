export const PLAYER_ONE = {
  id: "P1",
  playerIdentifier: "Mirael",
  totalScore: 0,
  totalHealth: 100,
  stats: {
    resilience: 17,
    exhaustion: 15,
    defense: 13,
  },
  imgSource: "../../public/Mirael.jpeg",
  age: 18,

  updateScore(addedPoints) {
    this.totalScore += addedPoints;
    return this.totalScore;
  },
  loseHealth(attack) {
    let lostPoints =
      (attack * this.stats.exhaustion - this.stats.defense) /
      this.stats.resilience;
    this.totalHealth -= lostPoints;
    return this.totalHealth;
  },
  gainHealth(healingAmount) {
    let healedPoints =
      (healingAmount / this.stats.exhaustion) * this.stats.resilience;
    this.totalHealth += healedPoints;
    return this.totalHealth;
  },
};

export const PLAYER_TWO = {
  id: "P2",
  playerIdentifier: "Elias",
  totalScore: 0,
  totalHealth: 100,
  stats: {
    resilience: 15,
    exhaustion: 10,
    defense: 20,
  },
  imgSource: "../../public/Elias.jpg",

  updateScore(addedPoints) {
    this.totalScore += addedPoints;
    return this.totalScore;
  },
  loseHealth(attack) {
    let lostPoints =
      (attack * this.stats.exhaustion - this.stats.defense) /
      this.stats.resilience;
    this.totalHealth -= lostPoints;
    return this.totalHealth;
  },
  gainHealth(healingAmount) {
    let healedPoints =
      (healingAmount / this.stats.exhaustion) * this.stats.resilience;
    this.totalHealth += healedPoints;
    return this.totalHealth;
  },
};
