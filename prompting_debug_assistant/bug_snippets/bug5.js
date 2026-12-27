function sortScoresDescending(scores) {
  const copy = scores.slice();
  copy.sort();
  copy.reverse();
  return copy;
}

function addBonus(score, bonus) {
  return score + bonus;
}

const rawScores = [100, 25, 9, 42, 5];
console.log("Sorted:", sortScoresDescending(rawScores));
console.log("With bonus:", addBonus("80", 10));
