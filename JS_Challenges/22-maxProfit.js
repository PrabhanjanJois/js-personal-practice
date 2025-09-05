// You’re given prices[i] (stock price on day i).
// You must buy once and sell once later → maximize profit.
// Return the maximum profit (0 if no profit).

const maxProfit = (arr) => {
  let minProfit = Infinity;
  let maxProfit = 0;
  for (let val of arr) {
    if (val < minProfit) {
      minProfit = val;
    } else {
      maxProfit = Math.max(maxProfit, val - minProfit);
    }
  }
  return maxProfit;
};
console.log(maxProfit([7, 1, 5, 3, 6, 4]));
