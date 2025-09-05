// Title : Hash Tag Generator

// Question 2 : The sentence/string should be converted into hashtag format
//              Eg : "hello every one" => #HelloEveryOne

const hashTagGenerator = (str) => {
  const strSplit = str.split(" ");
  //   const capString = strSplit.map((a) => a.charAt(0).toUpperCase() + a.slice(1));
  capString = strSplit.map((a) => a.replace(a[0], a[0].toUpperCase()));
  //   const hashedString = capString.reduce((a, c) => a + c, "#");
  hashedString = `#${capString.join("")}`;
  return hashedString;
};
console.log(hashTagGenerator("Hello I am learning javaScript"));
