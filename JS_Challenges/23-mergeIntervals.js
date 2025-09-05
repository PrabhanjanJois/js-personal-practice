// You are given an array of intervals where intervals[i] = [start_i, end_i].
// Merge all overlapping intervals and return the non-overlapping intervals.

const mergeIntervals = (arr) => {
  if (arr.length < 0) return null;

  arr.sort((a, b) => a[0] - b[0]);
  const res = [arr[0]];

  for (let i = 1; i < arr.length; i++) {
    const last = res[res.length - 1];
    const current = arr[i];

    if (current[0] <= last[1]) {
      last[1] = Math.max(last[1], current[1]);
    } else {
      res.push(current);
    }
  }
  return res;
};

console.log(
  mergeIntervals([
    [1, 3],
    [2, 6],
    [8, 10],
    [15, 18],
  ])
);
