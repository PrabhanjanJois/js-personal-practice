// Title 12: Duplicate number removal in array

const removeDuplicate = (values) => {
  const uniqueArray = values.filter((value, index, self) => {
    return self.indexOf(value) === index;
  });
  //using SET
  setArr = [...new Set(values)];
  return setArr;
};
console.log(removeDuplicate([236, 543634, 1, 1, 2]));
