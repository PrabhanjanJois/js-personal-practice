// Title 7: Find maximum number from the array

const findMax = (arr) => {
  //   sortedArray = arr.sort((a, b) => b - a);
  return Math.max(...arr);
  //   return sortedArray[0];
};
console.log(findMax([87834, 544, 543232323, -43784373478]));
