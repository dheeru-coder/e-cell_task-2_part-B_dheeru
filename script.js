let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {

    let userGuess = document.getElementById("guess").value;
    let result = document.getElementById("result");
    let attemptText = document.getElementById("attempts");

    if (userGuess == "") {
        result.innerText = "Enter a number first";
        return;
    }

    attempts++;

    if (userGuess == randomNumber) {
        result.innerText = "Correct Guess!";
    }
    else if (userGuess > randomNumber) {
        result.innerText = "Too High";
    }
    else {
        result.innerText = "Too Low";
    }

    attemptText.innerText = "Attempts: " + attempts;
}

function restartGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("guess").value = "";
    document.getElementById("result").innerText = "";
    document.getElementById("attempts").innerText = "";
}