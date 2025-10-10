console.log("Hello World!")



function getComputerChoice() {
    let random = Math.random() * 3;

    if (random < 1) {
        return "rock";
    } else if (random < 2) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    let answer = prompt("Enter Rock, Paper, Scissors");
    return answer;
}



function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    const paperBtn = document.querySelector("#paper");
    const rockBtn = document.querySelector("#rock");
    const scissorsBtn = document.querySelector("#scissors");

    function paperClick() { playRound('paper', getComputerChoice()); }
    function rockClick() { playRound('rock', getComputerChoice()); }
    function scissorsClick() { playRound('scissors', getComputerChoice()); }

    paperBtn.addEventListener('click', paperClick);
    rockBtn.addEventListener('click', rockClick);
    scissorsBtn.addEventListener('click', scissorsClick);

    function clear() {
        paperBtn.removeEventListener('click', paperClick);
        rockBtn.removeEventListener('click', rockClick);
        scissorsBtn.removeEventListener('click', scissorsClick);
    }
    let divScore = document.querySelector('.score');
    let divResult = document.querySelector('.roundResult')
    let string = `Human score:${humanScore}   Computer score:${computerScore} `;
    divScore.textContent = string;





    function playRound(humanChoice, computerChoice) {


        humanChoice = humanChoice.toLowerCase();

        let dependencies = {
            "paper": "rock",
            "scissors": "paper",
            "rock": "scissors"
        }

        if (humanChoice == computerChoice) {
            divResult.textContent = "Tie!";
            return;
        }

        if (dependencies[humanChoice] == computerChoice) {
            divResult.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
            humanScore++;
        } else {
            divResult.textContent = `You lose! ${computerChoice} beats ${humanChoice}`
            computerScore++;
        }
        string = `Human score:${humanScore}   Computer score:${computerScore} `;
        divScore.textContent = string;

        if (humanScore >= 5) {
            divResult.textContent = "Human win!!!"
            clear()

        } else if (computerScore >= 5) {
            divResult.textContent = "Computer win!"
            clear()
        }
    }







    console.log(`${humanScore} : ${computerScore}`)

    if (humanScore > computerScore) {
        console.log("You win!");
    } else if (humanScore < computerScore) {
        console.log("You lose!");
    } else {
        console.log("Tie!")
    }
}

playGame();