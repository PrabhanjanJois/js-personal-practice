// Title 16: find minimum number in the given array

const findMin = (arr) => {
  if (arr.length === 0) return false;
  return Math.min(...arr);
};

console.log(findMin([32, -434, 43443]));
