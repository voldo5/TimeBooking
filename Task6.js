// Find 1st duplicate in array

// Find the first duplicate in array.
// Example: [1,0,-5, 6, 1, 0],
// expected result: 1.

let arr = [1, 0, -5, 6, 1, 0];
// usefull array functions
// https://www.w3schools.com/js/js_array_methods.asp
// https://www.w3schools.com/js/js_array_iteration.asp#mark_filter

const notPos = arr.filter((x) => x <= 0);

const res = findDuplicate(arr);
console.log(res == null ? "Not found" : res);

function findDuplicate(array) {
  let originals = new Set();

  for (let i = 0; i < array.length; i++) {
    if (originals.has(array[i])) {
      return array[i];
    }
    originals.add(array[i]);
  }

  // AN: better to return null...?
  return null;

  // let setOfArray = new Set(array)
  // if (array.length === setOfArray.size) {
  //     return "There is no duplicate in this array"
  // }

  // for (let i = 0; i < array.length; i++) {
  //     if (array.includes(array[i], [i + 1])) {
  //         return array[i]
  //     }
  // }
}
