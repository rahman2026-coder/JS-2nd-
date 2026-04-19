// Task-1:
// Write a function to convert temperature from Celsius to Fahrenheit.

// Solution: 1
function tempFahrenhit(celsius) {
  return (celsius * 9) / 5 + 32;
}

console.log(tempFahrenhit(0));

// Task-2:
// You are given an array of numbers. Count how many times the a number is repeated in the array.
// sample-input: numbers = [5,6,11,12,98, 5]
// find: 5
// output: 2

// Solution: 2
const numbers = [5, 6, 11, 12, 98, 5];
let find = 5;
let count = 0;
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] === find) {
    count++;
  }
}

console.log(count);

// Task-3:
// Write a function to count the number of vowels in a string.
function countVowels(string) {
  let count = 0;
  let vowels = "aeiouAEIOU";
  for (i = 0; i < string.length; i++) {
    if (vowels.includes(string[i])) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("HELLO Dhaka"));
console.log(countVowels("HELLO Bangladesh"));

// Task-4:
// Write a function to find the longest word in a given string.
// sample-input: I am learning Programming to become a programmer
// sample-output: Programming
function findLongestWord(str) {
  let words = str.split(" ");
  let longest = "";

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }

  return longest;
}

let sentence = "I am learning Programming to become a programmer";
console.log(findLongestWord(sentence));

// Task-5:
// Generate a random number between 10 to 20.
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(getRandomNumber(10, 20));

// Task -6:
// Find the lowest number in the array below.
// const heights2 = [167, 190, 120, 165, 137];

const heights = [167, 190, 120, 165, 137];

const lowest = Math.min(...heights);

console.log(lowest);

// Task -7:
// Find the friend with the smallest name.
const heights2 = ["rahim", "robin", "rafi", "ron", "rashed"];

let smallestName = heights2[0];

for (let i = 1; i < heights2.length; i++) {
  if (heights2[i].length < smallestName.length) {
    smallestName = heights2[i];
  }
}

console.log(smallestName);

// Task-8:
// Your task is to calculate the total budget required to buy electronics:
// laptop = 35000 tk
// tablet = 15000 tk
// mobile = 20000 tk
// Write a JavaScript function named calculateElectronicsBudget that takes in the number of laptop, tablets,
// and mobile and returns the total money required.

function calculateElectronicsBudget(laptop, mobile, tablet) {
  const laptopPrice = 35000;
  const tabletPrice = 15000;
  const mobilePrice = 20000;

  const totalCost =
    laptop * laptopPrice + tablet * tabletPrice + mobile * mobilePrice;

  return totalCost;
}

const total = calculateElectronicsBudget(1, 1, 1);
console.log(total);

// Task-9:
// You are given an array of phone objects, each containing information about the model, brand, and price.
// Your task is to write a JavaScript function named findAveragePhonePrice that takes this array as input and
// returns the average price of phone.
// Input

const phones = [
  { model: "PhoneA", brand: "Iphone", price: 95000 },
  { model: "PhoneB", brand: "Samsung", price: 40000 },
  { model: "PhoneC", brand: "Oppo", price: 26000 },
  { model: "PhoneD", brand: "Nokia", price: 35000 },
  { model: "PhoneE", brand: "Iphone", price: 105000 },
  { model: "PhoneF", brand: "HTC", price: 48000 },
];
