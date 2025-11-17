const buttons = document.querySelectorAll(".choice");

const playerSpan = document.getElementById("player");
const computerSpan = document.getElementById("computer");
const resultSpan = document.getElementById("result");

const pScoreSpan = document.getElementById("pScore");
const cScoreSpan = document.getElementById("cScore");
const drawSpan = document.getElementById("draw");

const resetBtn = document.getElementById("resetBtn");

let pScore = 0, cScore = 0, draws = 0;

const options = ["stone", "paper", "scissor"];

buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        let playerChoice = btn.dataset.choice; 
        let computerChoice = options[Math.floor(Math.random() * 3)];

        playerSpan.textContent = playerChoice;
        computerSpan.textContent = computerChoice;

        let result = checkResult(playerChoice, computerChoice);
        resultSpan.textContent = result;

        // Score Count
        if (result === "You Win! 🎉") pScore++;
        else if (result === "You Lose 😞") cScore++;
        else draws++;

        pScoreSpan.textContent = pScore;
        cScoreSpan.textContent = cScore;
        drawSpan.textContent = draws;
    });
});

function checkResult(p, c) {
    if (p === c) return "Draw 😐";

    if (
        (p === "stone" && c === "scissor") ||
        (p === "paper" && c === "stone") ||
        (p === "scissor" && c === "paper")
    ) return "You Win! 🎉";

    return "You Lose 😞";
}

// Reset Game
resetBtn.onclick = () => {
    pScore = 0;
    cScore = 0;
    draws = 0;

    pScoreSpan.textContent = 0;
    cScoreSpan.textContent = 0;
    drawSpan.textContent = 0;

    playerSpan.textContent = "—";
    computerSpan.textContent = "—";
    resultSpan.textContent = "Start the Game!";
};
