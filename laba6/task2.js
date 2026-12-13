'use strict';

const { EventEmitter } = require('events');

const compose = (...fns) => {
  const emitter = new EventEmitter();

  const fn = (x) => {
    let res = x;
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        res = fns[i](res);
      }
      return res;
    } catch (err) {
      if (emitter.listeners('error').length > 0) {
        emitter.emit('error', err);
      }
    }
  };

  fn.on = (name, callback) => {
    emitter.on(name, callback);
  };

  return fn;
};

const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;
const fail = () => {
  throw new Error('Test error');
};

const f = compose(inc, fail, twice, cube);
f.on('error', e => console.log(e.message));
console.log(f(5));