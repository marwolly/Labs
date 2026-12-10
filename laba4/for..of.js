'use strict';

const sum = (...args) => {
  let result = 0;
  for (const num of args) {
    result += num;
  }
  return result;
};

console.log(sum(0, 9, 3));