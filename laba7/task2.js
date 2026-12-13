'use strict';

const removeElements = (array, ...items) => {
  for (const item of items) {
    const index = array.indexOf(item);
    if (index !== -1) array.splice(index, 1);
  }
};

const array = ['photo', 'text', 'video', 'audio'];
removeElements(array, 'video', 'audio', 'Berlin');
console.log(array);