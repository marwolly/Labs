'use strict';

const sum = (...args) => args.reduce((acc, current) => acc + current, 0);

console.log(sum(10, -3, 6, -1));