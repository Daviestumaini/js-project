// 1. Reverse a String
function reverseString(s) {
  return s.split('').reverse().join('');
}

// 2. Count Characters
function countChars(s) {
  return s.length;
}

// 3. Capitalize Words
function capitalizeWords(s) {
  return s.replace(/\b\w/g, c => c.toUpperCase());
}


// ============================================
// ARRAY FUNCTIONS
// ============================================

// 4. Find Maximum
function findMax(arr) {
  return arr.length ? Math.max(...arr) : 'N/A';
}

// 5. Find Minimum
function findMin(arr) {
  return arr.length ? Math.min(...arr) : 'N/A';
}

// 6. Sum of Array
function sumArray(arr) {
  return arr.reduce((acc, n) => acc + n, 0);
}

// 7. Filter Array
function filterArray(arr, condition) {
  return arr.filter(condition);
}


// ============================================
// MATHEMATICAL FUNCTIONS
// ============================================

// 8. Factorial
function factorial(n) {
  if (n < 0) return 'undefined';
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

// 9. Prime Number Check
function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

// 10. Fibonacci Sequence
function fibonacci(terms) {
  if (terms <= 0) return [];
  if (terms === 1) return [0];
  const seq = [0, 1];
  for (let i = 2; i < terms; i++) seq.push(seq[i - 1] + seq[i - 2]);
  return seq.slice(0, terms);
}


// ============================================
// EXAMPLE USAGE
// ============================================

// String
console.log(reverseString("hello world"));         // "dlrow olleh"
console.log(countChars("hello world"));            // 11
console.log(capitalizeWords("the quick brown fox")); // "The Quick Brown Fox"

// Array
console.log(findMax([3, 1, 9, 4, 7]));             // 9
console.log(findMin([3, 1, 9, 4, 7]));             // 1
console.log(sumArray([2, 4, 6, 8]));               // 20
console.log(filterArray([1,2,3,4,5,6], n => n % 2 === 0)); // [2, 4, 6]

// Math
console.log(factorial(6));                         // 720
console.log(isPrime(17));                          // true
console.log(isPrime(10));                          // false
console.log(fibonacci(8));                         // [0, 1, 1, 2, 3, 5, 8, 13]