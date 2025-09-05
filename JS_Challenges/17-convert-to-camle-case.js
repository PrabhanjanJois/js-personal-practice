// Title 17: Convert the string into camle case

const convertToCamleCase = (str) => {
  return str
    .trim()
    .split(" ")
    .reduce(
      (a, c) =>
        a.toLowerCase() + c.charAt(0).toUpperCase() + c.slice(1).toLowerCase()
    );
};
const convertToCamleCaseUsingMap = (str) => {
  return str
    .split(" ")
    .map((val, i) => {
      if (i === 0) return val.toLowerCase();
      return val.charAt(0).toUpperCase() + val.slice(1).toLowerCase();
    })
    .join("");
};
const convertToSnakeCase = (str) => {
  return str.replace(" ", "_").toLowerCase();
};
console.log(convertToSnakeCase("Hello worLd"));
