// TODO: Define constants for the form and the result display area

let num = document.getElementById('numberInput');
let result = document.getElementById('result');
let for1 = document.getElementById('FizzBuzzForm');
let submitButton = document.getElementById('submit');
console.log(for1)
// TODO: Add the first line of the event listener to handle form submission


for1.addEventListener('submit', function(event) {
    event.preventDefault();
    if (num.value % 3 === 0 && num.value % 5 === 0) {
    output = "FizzBuzz";
} else if (num.value % 3 === 0) {
    output = "Fizz";
} else if (num.value % 5 === 0) {
    output = "Buzz";
} else {
    output = num.value;
}
    // Prevent the form from refreshing the page
    
    result.textContent = output;
});



// Display the result on the page



// TODO: Get the number from the form input
console.log(num.value);
// TODO: Write FizzBuzz logic here
// If divisible by both 3 and 5, set the output to "FizzBuzz"
// If divisible by 3, set the output to "Fizz"
// If divisible by 5, set the output to "Buzz"
// Otherwise, set the output to the number itself
