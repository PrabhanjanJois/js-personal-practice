// Title 20: Reverse a string without using js libraries or functions

const reverseString = (str) => {
  val = "";
  for (i = str.length; i >= 1; i--) {
    val = val + str[i - 1];
  }
  return val;
};
console.log(reverseString("abc"));
