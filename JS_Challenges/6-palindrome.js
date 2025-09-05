// Title 6: Check for Plaindrome

// Question 6 : given condtions 1-> ignore spaces and other special characters 2-> case insenstive

const isPlaindrome = (value) => {
  string = value
    .replace(/[\s~`!@#$%^&*(){}\[\];:"'<,.>?\/\\|_+=-]/g, "")
    .toLowerCase();

  //   splitString = string.split("");
  //   reverseSplit = string.split("").reverse();
  //   let check = true;
  //   for (i = 0; i < splitString.length; i++) {
  //     if (splitString[i] !== reverseSplit[i]) {
  //       check = false;
  //     }
  //   }
  //   //   return check;

  // best method
  reverseSplit = string.split("").reverse().join("");

  if (string === reverseSplit) {
    return true;
  } else {
    return false;
  }
};
console.log(isPlaindrome(" Koooo hjdsj"));
