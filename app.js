// Q1: City Name Check
function checkCity() {
    let city = document.getElementById("cityInput").value.toLowerCase();
    let result = document.getElementById("q1Result");
    if (city === "karachi") {
        result.innerText = "Welcome to city of lights";
    } else {
        result.innerText = "Welcome to " + city;
    }
}

// Q2: Gender Greeting
function greetUser() {
    let gender = document.getElementById("genderInput").value.toLowerCase();
    let result = document.getElementById("q2Result");
    if (gender === "male") {
        result.innerText = "Good Morning Sir";
    } else if (gender === "female") {
        result.innerText = "Good Morning Ma'am";
    } else {
        result.innerText = "Good Morning";
    }
}

// Q3: Traffic Signal
function checkSignal() {
    let color = document.getElementById("signalInput").value.toLowerCase();
    let result = document.getElementById("q3Result");
    if (color === "red") {
        result.innerText = "Must Stop";
    } else if (color === "yellow") {
        result.innerText = "Ready to move";
    } else if (color === "green") {
        result.innerText = "Move now";
    } else {
        result.innerText = "Invalid color";
    }
}

// Q5: Secret Number Game
let secretNumber = 7;
function guessNumber() {
    let guess = parseInt(document.getElementById("guessInput").value);
    let result = document.getElementById("q5Result");
    if (guess === secretNumber) {
        result.innerText = "Bingo! Correct answer";
    } else if (guess + 1 === secretNumber || guess - 1 === secretNumber) {
        result.innerText = "Close enough to the correct answer";
    } else {
        result.innerText = "Try again";
    }
}

// Q6: Number Divisible by 3
function checkDivBy3() {
    let num = parseInt(document.getElementById("div3Input").value);
    let result = document.getElementById("q6Result");
    if (num % 3 === 0) {
        result.innerText = num + " is divisible by 3";
    } else {
        result.innerText = num + " is not divisible by 3";
    }
}

// Q8: Even or Odd
function checkEvenOdd() {
    let num = parseInt(document.getElementById("evenOddInput").value);
    let result = document.getElementById("q8Result");
    if (num % 2 === 0) {
        result.innerText = num + " is even";
    } else {
        result.innerText = num + " is odd";
    }
}

// Q9: Weather Message
function checkWeather() {
    let temp = parseInt(document.getElementById("tempInput").value);
    let result = document.getElementById("q9Result");
    if (temp > 40) {
        result.innerText = "It is too hot outside.";
    } else if (temp > 30) {
        result.innerText = "The Weather today is Normal.";
    } else if (temp > 20) {
        result.innerText = "Today’s Weather is cool.";
    } else if (temp > 10) {
        result.innerText = "OMG! Today’s weather is so Cool.";
    } else {
        result.innerText = "It's freezing outside!";
    }
}

// Q10: Simple Calculator
function calculate() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let op = document.getElementById("operator").value;
    let result = document.getElementById("q10Result");
    let ans;

    if (op === "+") {
        ans = num1 + num2;
    } else if (op === "-") {
        ans = num1 - num2;
    } else if (op === "*") {
        ans = num1 * num2;
    } else if (op === "/") {
        ans = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
    } else if (op === "%") {
        ans = num1 % num2;
    } else {
        ans = "Invalid operator";
    }
    result.innerText = "Result: " + ans;
}

// Q11: Grade Calculator based on Percentage table
function calcGrade() {
    let percent = parseFloat(document.getElementById("percentInput").value);
    let result = document.getElementById("q11Result");
    
    if (percent >= 80) {
        result.innerText = "Grade: A-one | Remarks: Excellent";
    } else if (percent >= 70) {
        result.innerText = "Grade: A | Remarks: Good";
    } else if (percent >= 60) {
        result.innerText = "Grade: B | Remarks: You need to improve";
    } else if (percent >= 0) {
        result.innerText = "Grade: Fail | Remarks: Sorry";
    } else {
        result.innerText = "Invalid percentage";
    }
}








// 2. Compare two numbers
function compareNumbers() {
    let num1 = +prompt("Enter first number:");
    let num2 = +prompt("Enter second number:");

    if (num1 > num2) {
        alert("First number is larger");
    } else if (num2 > num1) {
        alert("Second number is larger");
    } else {
        alert("Both numbers are equal");
    }
}


// 3. Positive / Negative / Zero
function checkNumber() {
    let num = +prompt("Enter a number:");

    if (num > 0) {
        alert("Positive");
    } else if (num < 0) {
        alert("Negative");
    } else {
        alert("Zero");
    }
}


// 4. Vowel check
function checkVowel() {
    let ch = prompt("Enter a character:");

    ch = ch.toLowerCase();

    if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
        alert("True (Vowel)");
    } else {
        alert("False (Not a vowel)");
    }
}


// 5. Password check
function checkPassword() {
    let correctPassword = "12345";

    let userPassword = prompt("Enter your password:");

    if (!userPassword) {
        alert("Please enter your password");
    } else if (userPassword === correctPassword) {
        alert("Correct! Password matched");
    } else {
        alert("Incorrect password");
    }
}
