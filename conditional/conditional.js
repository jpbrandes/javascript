// Conditional statements are used directly to control the flow and output of the program

// Some examples

let theNumber = Number(prompt("Pick a number"));
if (!Number.isNaN(theNumber)) {
    console.log("Your number is the square root of " + theNumber * theNumber);
}

console.log("------------------")

let num = Number(prompt("Pick a number"));
    if (num < 10) {
    console.log("Small");
    } else if (num < 100) {
    console.log("Medium");
    } else {
    console.log("Large");
}

console.log("------------------")

switch (prompt("What is the weather like?")) {
    case "rainy":
        console.log("Remember to bring an umbrella.");
        break;
    case "sunny":
        console.log("Dress lightly.");
    case "cloudy":
        console.log("Go outside.");
        break;
    default:
        console.log("Unknown weather type!");
        break;
}
