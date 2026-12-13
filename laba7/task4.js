'use strict';

const difference = (array1, array2) => {
  const result = [];
  for (const item of array1) {
    if (!array2.includes(item)) result.push(item);
  }
  return result;
};

const numbers1 = [7, -2, 10, 5, 0];
const numbers2 = [0, 10];
const result1 = difference(numbers1, numbers2);
console.log(result1);