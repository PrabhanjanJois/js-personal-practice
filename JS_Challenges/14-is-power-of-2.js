// Title 14: check if the given number is power of 2

const checkPowerOfTwo = (val) => {
  ans = false;
  for (i = 0; i < val; i++) {
    if (2 ** i === val) {
      ans = true;
    }
  }
  return ans;
};
console.log(checkPowerOfTwo(32));
