'use strict';

const persons = {
  lenin: { born: 1870, died: 1924 },
  mao: { born: 1893, died: 1976 },
  gandhi: { born: 1869, died: 1948 },
  hirohito: { born: 1901, died: 1989 },
};

const ages = (data) => {
  const result = {};
  for (const name in data) {
    const person = data[name];
    result[name] = person.died - person.born;
  }
  return result;
};

console.log(ages(persons));