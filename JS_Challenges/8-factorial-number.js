// Title 8: Find factorail of the number

const factorail = (val) => {
  let fact = 1;
  for (i = 1; i <= val; i++) {
    fact = fact * i;
  }
  return fact;
};
console.log(factorail(4));
