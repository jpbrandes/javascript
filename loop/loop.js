// I can perform tasks this way:

console.log(0);
console.log(2);
console.log(4);
console.log(6);
console.log(8);
console.log(10);
console.log(12);

// It works, but it's not very efficient

console.log("----------")

let number = 0;
    while (number <= 12) {
    console.log(number);
    number = number + 2;
}

console.log("----------")

// Next example

let result = 1;
let counter = 0;
while (counter < 10) {
    result = result * 2;
    counter = counter + 1;
}
console.log(result);

// This program will force you to put our name using using the '!' operator, converting to a boolean value

let yourName;
do {
    yourName = prompt("Who are you?");
} while (!yourName);

console.log("Hello " + yourName);

console.log("----------")

// Finally the for loop structure

for (let number = 0; number <= 12; number = number + 2) {
console.log(number);
}

// You can stop a loop using the break statement

for (let current = 20; ; current = current + 1) {
    if (current % 7 == 0) {
    console.log(current);
    break;
}
}
