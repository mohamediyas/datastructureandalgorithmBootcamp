// time complexity examples

// this is O(n) time complexity
function addUpto(n) {
  let total = 0;

  for (let i = 0; i <= n; i++) {
    total += i;
  }

  return total;
}
let t1 = performance.now();
console.log(addUpto(78));
let t2 = performance.now();
console.log(`Time taken: ${(t2 - t1) / 1000} seconds`);

// this is O(1) time complexity
// add without loop
function addUptoFormula(n) {
  return (n * (n + 1)) / 2;
}
let t3 = performance.now();
console.log(addUptoFormula(78));
let t4 = performance.now();
console.log(`Time taken: ${(t4 - t3) / 1000} seconds`);

// this is O(n^2) time complexity
function addUptotwoloop(n) {
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j < n; j++) {
      console.log(i, j);
    }
  }
}
addUptotwoloop(3);

//log atleat 5
// this is also a  O(n) time complexity
function logAtLeast5(n) {
  for (let i = 1; i <= Math.max(5, n); i++) {
    console.log(i);
  }
}

logAtLeast5(3);
logAtLeast5(7);
logAtLeast5(5);

//this is O(1) time complexity
function logAtMost5(n) {
  for (let i = 1; i <= Math.min(5, n); i++) {
    console.log(i);
  }
}

logAtMost5(3);
logAtMost5(7);
logAtMost5(0);

// space complexity

//number boolean undefined null are all O(1) space complexity constant space

//strings are O(n) space complexity where n is the length of the string

//arrays are O(n) space complexity where n is the length of the array

//this is O(1) space complexity

function sum(arr) {
  let total = 0; // O(1) space complexity
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}

//this is O(n) space complexity
function double(arr) {
  let newArr = []; // O(n) space complexity
  for (let i = 0; i < arr.length; i++) {
    newArr.push(arr[i] * 2);
  }
  return newArr;
}

// Big O cheat sheet
// O(1)      ← Constant (fastest)
// O(log n)  ← Logarithmic
// O(n)      ← Linear
// O(n²)     ← Quadratic (slowest)
