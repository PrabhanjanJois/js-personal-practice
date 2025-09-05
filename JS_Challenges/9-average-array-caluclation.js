// Title 9: Calculate the average in given array

const calculateAverage = (values) => {
  average = values.reduce((a, c) => a + c);
  return average / values.length;
};

console.log(calculateAverage([10, 20, 20]));
