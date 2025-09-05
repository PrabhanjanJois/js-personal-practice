// Title 18: Check the case of the character (lower/upper)

const checkcaseChar = (char) => {
  asciiCode = char.charCodeAt(0);
  val = char.toLowerCase().charCodeAt(0);
  console.log(val, asciiCode);
  if (val > asciiCode) return "Upper case";
  return "Lower case";
  //   return char === char.toUpperCase();
};

console.log(checkcaseChar("a"));
