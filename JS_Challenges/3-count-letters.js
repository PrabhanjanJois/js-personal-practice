// Title : Count Occurances of Character

// Question 3 : write a function called countChar that takes two parameters: a string and charactert
//              count. The function should return the number of times the character appears in the string

const countChar = (word, letter) => {
  wordSplit = word.split("");
  console.log(wordSplit);
  let occurance = 0;
  //   for (a = 0; a < wordSplit.length; a++) {
  //     if (wordSplit[a].toLowerCase() === letter.toLowerCase()) {
  //       occurance++;
  //     }
  //   }
  wordSplit.map((a) => {
    if (a.toLowerCase() === letter.toLowerCase()) {
      console.log(a, letter);
      occurance++;
    }
  });

  const value = wordSplit.reduce((a, c) => {
    if (c.toLowerCase() === letter.toLowerCase()) {
      a++;
    }
    return a;
  }, 0);
  return value;
};
console.log(countChar("PrAbhanjan", "a"));
