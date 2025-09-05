// Title 19: Check if the given substring is present in the begining of the string

const subStringCheck = (str, subStr) => {
  //   strArr = str.trim().split(" ");
  //   return strArr[0] === subStr;
  //   return str.slice(0, subStr.length) === subStr;
  return str.startsWith(subStr);
};
console.log(subStringCheck("hello world", "hello"));
