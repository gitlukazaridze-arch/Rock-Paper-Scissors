function getComputerChoice(){
    const choiceArray = ["rock", "paper", "scissors"];
    let randomChoice = Math.round(Math.random()*2);
    return choiceArray[randomChoice];
}


let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice){
    const r = "rock";
    const p = "paper";
    const s = "scissors";
    const computerChoice = getComputerChoice();
    const yourImage = document.createElement("img");
    const computerImage = document.createElement("img");
    const yourDiv = document.querySelector(".yours");
    const computerDiv = document.querySelector(".computers");
    const myScore = document.querySelector("#myScore");
    const pcScore = document.querySelector("#pcScore");
    yourImage.src = `Images/${humanChoice}.png`;
    computerImage.src = `Images/${computerChoice}.png`;
    yourImage.alt = humanChoice;
    computerImage.alt = computerChoice;
    yourDiv.lastElementChild?.remove();
    computerDiv.lastElementChild?.remove();
    yourDiv.append(yourImage);
    computerDiv.append(computerImage);
    const hr = humanChoice === r;
    const hp = humanChoice === p;
    const hs = humanChoice === s;
    const cr = computerChoice === r;
    const cp = computerChoice === p;
    const cs = computerChoice === s;
    if (hr && cp || hp && cs || hs && cr){
        result.textContent = `You Lose, ${humanChoice} doesn't beat ${computerChoice}`;
        computerScore++;
    }else if (hr && cr || hp && cp || hs && cs){
        result.textContent = `TIE`;
    }else{
        result.textContent = `You Win, ${humanChoice} beats ${computerChoice}`;
        humanScore++;
    }
    myScore.textContent = `Your Score: ${humanScore}`;
    pcScore.textContent = `Computer Score: ${computerScore}`;
    if (humanScore === 5){
        result.textContent = "YOU WON THE GAME!"
        humanScore = 0;
    }else if (computerScore === 5){
        result.textContent = "YOU LOST THE GAME!"
        computerScore = 0;
    }
}

const buttons = document.querySelectorAll(".choices");
const result = document.querySelector(".result");
buttons.forEach(button => {
    button.addEventListener("click", function(e){
        const humanChoice = e.target.id;
        playRound(humanChoice);
    })
})