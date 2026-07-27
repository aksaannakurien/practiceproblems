for (let i = 1; i <= 10; i++) {
    console.log(i);
}

function sumArray(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
}

console.log(sumArray([10, 20, 30, 40]));

function findLargest(arr) {
    let largest = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }

    return largest;
}

console.log(findLargest([5, 10, 25, 15]));

function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

console.log(checkEvenOdd(8));
console.log(checkEvenOdd(7));

function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log(reverseString("Hello"));


const a = [1, 2];
const b = [3, 4];

const result = [...a, ...b];

console.log(result);

const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers.filter(num => num % 2 === 0);

console.log(evenNumbers);

const name = "Alice";
const msg = `Hello ${name}, welcome!`;

console.log(msg);

const greet = (name) => {
    return `Hello, ${name}`;
};

console.log(greet("Alice"));