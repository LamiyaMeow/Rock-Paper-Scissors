console.log("Hello World!")



function getComputerChoice (){
    let random = Math.random() * 3;

    if (random < 1) {
        return "rock";
    } else if (random < 2) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice () {
    let answer = prompt("Enter Rock, Paper, Scissors");
    return answer;
}



function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();

        let dependencies = {
            "paper": "rock",
            "scissors": "paper",
            "rock": "scissors"
        }

        if (humanChoice == computerChoice) {
            console.log("Tie!");
            return;
        }

        if (dependencies[humanChoice] == computerChoice) {
            console.log(`You win! ${humanChoice} beats ${computerChoice}`)
            humanScore++;
        } else {
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`)
            computerScore++;
        }
    }

    for (let i = 0; i < 5; i++) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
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