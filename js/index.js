// 1
let numbers = [1, 5, 8];
numbers[1] = 10;
console.log( numbers);

// 2
let strings = ["apple", "banana", "orange"];
strings.push("grape");
console.log( strings);

// 3
let numsForSum = [2, 4, 6, 8];
let sum = 0;
for (let i = 0; i < numsForSum.length; i++) {
  sum += numsForSum[i];
}
console.log(sum);

// 4
let fiveNumbers = [3, 7, 1, 9, 4];
for (let i = 0; i < fiveNumbers.length; i++) {
  console.log(fiveNumbers[i]);
}

// 5
let fiveStrings = ["cat", "elephant", "house", "sun", "computer"];
for (let i = 0; i < fiveStrings.length; i++) {
  if (fiveStrings[i].length > 5) {
    console.log(fiveStrings[i]);
  }
}

// 6
let tenNumbers = [4, 12, 7, 25, 3, 18, 9, 1, 30, 6];
let max = tenNumbers[0];

for (let i = 1; i < tenNumbers.length; i++) {
  if (tenNumbers[i] > max) {
    max = tenNumbers[i];
  }
}
console.log(max);

// 7
for (let i = 0; i < tenNumbers.length; i++) {
  if (tenNumbers[i] % 2 === 0) {
    console.log(tenNumbers[i]);
  }
}
