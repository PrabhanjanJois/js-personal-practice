// Title : Longest word in a string

// Question : write a function findLongestWord that takes a string as a input and returns the
//            longest word in the string. If there were multiple longest words return the
//            first one encountered.

//Method 1 using sort
const findLongestWord1 = (str) => {
  const strSplit = str.split(" ");
  const sortedStringArray = strSplit.sort((a, b) => b.length - a.length);
  return sortedStringArray[0];

  //   const sortedStringArray2 = strSplit.sort((a, b) => a.length - b.length);
  //   console.log(sortedStringArray2);
  //   return sortedStringArray2.at(-1);
};

//Method 2 using reducer
const findLongestWord2 = (str) => {
  const strSplit = str.split(" ");
  const sortedStringArray = strSplit.reduce(
    (accumulator, current_value) =>
      current_value.length > accumulator.length ? current_value : accumulator,
    ""
  );
  return sortedStringArray;
};

console.log(findLongestWord2("Hello I am learning javaScript"));
