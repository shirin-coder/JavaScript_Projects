

const choices = ["rock","paper","scissors"];

const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");


function playGame(playerChoice){
    const computerChoice = choices[(Math.floor(Math.random()*3))];
    let result = "";

    if(playerChoice === computerChoice){
        result = "IT'S A TIE!";
    }
    else if(playerChoice === "rock"){
        if(computerChoice === "scissors"){
            result = "you win!";
        }
        else{
            result = "you lose!";
        }
    }
    else if(playerChoice === "paper"){
        if(computerChoice === "rock"){
            result = "you win!";
        }
        else{
            result = "you lose!";
        }
    }
    else if(playerChoice === "scissors"){
        if(computerChoice === "paper"){
            result = "you win!";
        }
        else{
            result = "you lose!";
        }
    }

    playerDisplay.textContent = `PLAYER: ${playerChoice}`;
    computerDisplay.textContent = `COMPUTER: ${computerChoice}`;
    resultDisplay.textContent = result;

    resultDisplay.classList.remove("greenText","redText");
    if(result === "you win!"){
        resultDisplay.classList.add("greenText");
    }

    else if(result === "you lose!"){
        resultDisplay.classList.add("redText");
    }


}