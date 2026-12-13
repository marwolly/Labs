'use strict';

const contract = (fn, ...types) => {
  return (...args) => {
    for (let i = 0; i < types.length - 1; i++) {
      const argType = types[i].name.toLowerCase();
      if (typeof args[i] !== argType) {
        throw new TypeError(`Argument type ${argType} expected`);
      }
    }

    const res = fn(...args);
    const resType = types[types.length - 1].name.toLowerCase();
    if (typeof res !== resType) {
      throw new TypeError(`Result type ${resType} expected`);
    }

    return res;
  };
};

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
const res1 = addNumbers(2, 3);
console.dir(res1);

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
const res2 = concatStrings('Hello ', 'world!');
console.dir(res2);