function getComputerChoice(){
    const choiceArray = ["rock", "paper", "scissors"];
    let randomChoice = Math.round(Math.random()*2);
    return choiceArray[randomChoice];
}

function getHumanChoice(){
    let notValid = true;
    let humanChoice;
    while (notValid){
        humanChoice = prompt("Rock, Paper or Scissors");
        if (humanChoice.toLowerCase() === "rock" || humanChoice.toLowerCase() === "paper" || humanChoice.toLowerCase() === "scissors"){
            notValid = false;
        }
    }
    return humanChoice.toLowerCase();
}

let humanScore = 0;
let computerScore = 0;

function playRound(){
    const r = "rock";
    const p = "paper";
    const s = "scissors";
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    if (humanChoice === r && computerChoice === p){
        console.log(`You Lose, ${r} doesn't beat ${p}`);
        computerScore++;
        return
    }else if (humanChoice === r && computerChoice === r){
        console.log(`TIE`);
        return
    }
    else if (humanChoice === r && computerChoice === s){
        console.log(`You Win, ${r} beats ${s}`);
        humanScore++;
        return
    }
    else if (humanChoice === p && computerChoice === p){
        console.log(`TIE`);
        return
    }
    else if (humanChoice === p && computerChoice === r){
        console.log(`You Win, ${p} beats ${r}`);
        humanScore++;
        return
    }else if (humanChoice === p && computerChoice === s){
        console.log(`You Lose, ${p} doesn't beat ${s}`);
        computerScore++;
        return
    }else if (humanChoice === s && computerChoice === p){
        console.log(`You Win, ${s} beats ${p}`);
        humanScore++;
        return
    }else if (humanChoice === s && computerChoice === r){
        console.log(`You Lose, ${s} doesn't beat ${r}`);
        computerScore++;
        return
    }else if (humanChoice === s && computerChoice === s){
        console.log(`TIE`);
        return
    }
}

function playGame(){
    for (let i = 0; i < 5; i++){
        playRound()
    }
    if (humanScore > computerScore){
        console.log("You WIN the game!");
    }else if (humanScore < computerScore){
        console.log("You LOSE the game!");
    }else{
        console.log("You TIE the game!");
    }
    humanScore = 0;
    computerScore = 0;
}