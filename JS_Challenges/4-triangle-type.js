// Title 4 : Triangle type based on length.

//  Question 4 : write a function where based on each length of the triangle the type should be returned.

const triangleType = (a, b, c) => {
  if (a === b && b === c) {
    return "eqilateral";
  } else if (a === b || a === c || b === c) {
    return "isosceles";
  } else {
    return "scalene";
  }
};
console.log(triangleType(1, 3, 4));
