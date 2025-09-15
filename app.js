let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const message = document.querySelector("#message");
const userScorepara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#comp-score");

const generatecompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = ()=> {
    message.innerText = "It's a Draw!";
    message.style.backgroundColor = "gray";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorepara.innerText = userScore;
        message.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
        message.style.backgroundColor = "green";
    } else {
        computerScore++;
        compScorepara.innerText = computerScore;
        message.innerText = `You Lose! ${compChoice} beats Your ${userChoice}`;
        message.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) => {
    // Generate computer Choice -> Modular
    const compChoice = generatecompChoice();


    if(userChoice === compChoice) {
        drawGame();
    }
    else {
        let userWin = true;
        
        if(userChoice === "rock") {
        //Scissors, Paper
        userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            //Rock, Scissors
            userWin = compChoice === "scissors" ? false : true;
        } else {
            //Paper, Rock
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () =>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});