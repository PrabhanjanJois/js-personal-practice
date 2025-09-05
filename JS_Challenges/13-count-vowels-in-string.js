// Title 13: Count the vowels in the given string

const countVowels = (val) => {
  vowels = ["a", "e", "i", "o", "u"];
  ans = val
    .toLowerCase()
    .split("")
    .reduce((a, c) => {
      if (vowels.includes(c)) {
        a++;
      }
      return a;
    }, 0);
  return ans;
};

console.log(countVowels("Hello world"));
