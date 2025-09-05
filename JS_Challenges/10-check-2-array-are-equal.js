// Title 10: Check if 2 given array's are equal are not.

const checkTowArrays = (arr1, arr2) => {
  if (arr1.length !== arr2.length) {
    return false;
  }
  //   check = true;
  //   for (i = 0; i < arr1.length; i++) {
  //     if (arr1[i] !== arr2[i]) {
  //       check = false;
  //     }
  //   }
  check = arr1.every((cur, index) => cur === arr2[index]);
  return check;
};

console.log(checkTowArrays([1, 2, 3], [1, 2, 3]));
