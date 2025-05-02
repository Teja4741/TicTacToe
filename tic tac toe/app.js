let boxes = document.querySelectorAll(".box-button");
let resetbutton = document.querySelector("#reset");
let newButton = document.querySelector("#newgame");
let msgContainer = document.querySelector("#msg-container");
let msg = document.querySelector("#msg");
let closeMsgBtn = document.querySelector("#close-msg");
let turnIndicator = document.querySelector("#turnindicator");

let xScoreEl = document.getElementById("x-score");
let oScoreEl = document.getElementById("o-score");

let player0 = true;
let count = 0;
let iswinner = false;

let xScore = 0;
let oScore = 0;

const winningPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetBoard = () => {
    player0 = true;
    iswinner = false;
    count = 0;
    turnIndicator.innerText = "It's O's turn";
    msg.innerText = "";
    msgContainer.classList.remove("show");
    enableAllBoxes();
};

const resetGame = () => {
    xScore = 0;
    oScore = 0;
    updateScores();
    resetBoard();
};

const updateScores = () => {
    xScoreEl.innerText = xScore;
    oScoreEl.innerText = oScore;
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (iswinner || box.innerText !== "") return;

        if (player0) {
            box.innerText = "O";
            turnIndicator.innerText = "It's X's turn";
        } else {
            box.innerText = "X";
            turnIndicator.innerText = "It's O's turn";
        }

        box.disabled = true;
        player0 = !player0;
        count++;

        checkwinner();
        if (count === 9 && !iswinner) {
            drawGame();
        }
    });
});

const checkwinner = () => {
    for (let pattern of winningPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
            showWinner(pos1);
            break;
        }
    }
};

const showWinner = (winner) => {
    iswinner = true;
    msg.innerText = `🎉 Congratulations! ${winner} is the winner!`;
    msgContainer.classList.add("show");
    turnIndicator.innerText = "";
    disableAllBoxes();

    if (winner === "X") xScore++;
    else if (winner === "O") oScore++;

    updateScores();
};

const drawGame = () => {
    msg.innerText = "🤝 It's a draw!";
    msgContainer.classList.add("show");
    turnIndicator.innerText = "";
};

const disableAllBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};

const enableAllBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    });
};

resetbutton.addEventListener("click", resetBoard);
newButton.addEventListener("click", resetGame);

closeMsgBtn.addEventListener("click", () =>
    msgContainer.classList.remove("show")
);

const rulesbtn = document.querySelector(".rules-btn");
const rulespage = document.getElementById("rules-hide");
const closebtn = document.getElementById("closerules");

rulesbtn.addEventListener("click", () => {
    rulespage.classList.remove("hide");
});

closebtn.addEventListener("click", () => {
    rulespage.classList.add("hide");
});

updateScores();