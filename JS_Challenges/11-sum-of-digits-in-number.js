// Title 11: Sum of all the digits in the given number

const sumDigits = (val) => {
  ans = val
    .toString()
    .split("")
    .reduce((a, c) => parseInt(a) + parseInt(c));
  return ans;
};

console.log(sumDigits(111));
