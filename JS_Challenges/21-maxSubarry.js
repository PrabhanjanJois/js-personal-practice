// Given an integer array nums,
// find the contiguous subarray (containing at least one number) which has the largest sum, and return its sum.

const maxSubbary = (arr) => {
  let currentSum = arr[0];
  let maxSum = arr[0];
  for (let i = 1; i < arr.length; i++) {
    currentSum = Math.max(arr[i], currentSum + arr[i]);
    maxSum = Math.max(maxSum, currentSum);
  }
  return maxSum;
};
console.log(maxSubbary([1, 2, 43, 43, 43]));
