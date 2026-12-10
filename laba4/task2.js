'use strict';

const max = (arr) => {
  let result = arr[0][0];
  for (const row of arr) {
    for (const num of row) {
      if (num > result) {
        result = num;
      }
    }
  }
  return result;
};

console.log(max([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));