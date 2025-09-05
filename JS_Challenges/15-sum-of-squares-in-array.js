// Title 15: find sum of all the elements in array squared.

const findSquareSum = (arr) => {
  ans = arr.reduce((a, c) => a + c * c, 0);
  return ans;
};

console.log(findSquareSum([1, 2, 3]));
