function sortScoresDescending(scores) {
  const copy = scores.slice();
  copy.sort((a, b) => b - a);
  return copy;
}

function addBonus(score, bonus) {
  return Number(score) + Number(bonus);
}

const rawScores = [100, 25, 9, 42, 5];
const sorted = sortScoresDescending(rawScores);
const bonused = addBonus("80", 10);
if (JSON.stringify(sorted) !== "[100,42,25,9,5]" || bonused !== 90) {
  throw new Error("Unexpected sort or bonus output");
}
console.log("Sorted:", sorted);
console.log("With bonus:", bonused);
