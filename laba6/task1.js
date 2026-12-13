'use strict';

const pipe = (...fns) => {
  if (!fns.every((fn) => typeof fn === 'function')) {
    throw new TypeError('All pipe arguments should be functions');
  }

  return (x) => {
    let result = x;
    for (const fn of fns) {
      result = fn(result);
    }
    return result;
  };
};

const inc = (x) => ++x;
const twice = (x) => x * 2;
const cube = (x) => x ** 3;

const f1 = pipe(inc, twice, cube);
console.log(f1(5));

const f2 = pipe(inc, inc);
console.log(f2(7));