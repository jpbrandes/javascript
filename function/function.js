// A function is a reusable block of code

const square = function(x) {
    return x * x;
};
    console.log(square(12));


// Other example

const makeNoise = function() {
    console.log("Pling!");
};
    makeNoise();

const roundTo = function(n, step) {
    let remainder = n % step;
        return n - remainder + (remainder < step / 2 ? 0 : step);
};
console.log(roundTo(23, 10));

const hummus = function(factor) {
    const ingredient = function(amount, unit, name) {
        let ingredientAmount = amount * factor;
        if (ingredientAmount > 1) {
            unit += "s";
        }
        console.log(`${ingredientAmount} ${unit} ${name}`);
    };
    ingredient(1, "can", "chickpeas");
    ingredient(0.25, "cup", "tahini");
    ingredient(0.25, "cup", "lemon juice");
    ingredient(1, "clove", "garlic");
    ingredient(2, "tablespoon", "olive oil");
    ingredient(0.5, "teaspoon", "cumin");
};
