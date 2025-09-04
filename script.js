let userScore = 0;
let compScore = 0;
let drawScore = 0;
let Counter = 0;

let msg = document.querySelector("#msg");
let user_Score = document.querySelector("#user-score");
let comp_Score = document.querySelector("#comp-score");
let drwa_Score = document.querySelector("#draw-score");
let counter = document.querySelector("#counter");

const choices = document.querySelectorAll(".choice");


const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIndx = Math.floor(Math.random() * 3);
    return options[randIndx];
}
const drawGame = () => {
    console.log("Game was draw");
    msg.innerText = "Game Was Draw";
    drawScore++;
    drwa_Score.innerText = drawScore;
}

const showWinner = (userWin) => {
    if (userWin) {
        console.log("You Win");
        msg.innerText = "You Win";
        // userScore();
        userScore++;
        user_Score.innerText = userScore;

    } else {
        console.log("You lose");
        msg.innerText = "You lose";
        // compScore();
        compScore++;
        comp_Score.innerText = compScore;
    }
}



const playGame = (userChoice) => {
    console.log("user choice ", userChoice);
    const compChoice = genCompChoice();
    console.log("comp choice ", compChoice);
    Counter++;
    counter.innerText = Counter;

    if (userChoice === compChoice) {
        // console.log("Match Draw");
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin);
    }
}

choices.forEach((choice) => {

    // console.log(choice);
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        // console.log("choice clicked", userChoice);
        playGame(userChoice);
    });
});