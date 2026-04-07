
const Gameboard = (() => {
    const board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;

    const setMark = (index, mark) => {
        if (board[index] === "") {
            board[index] = mark;
            return true;
        }
        return false;
    };

    const resetBoard = () => {
        for (let i = 0; i < board.length; i++) board[i] = "";
    };

    return { getBoard, setMark, resetBoard };
})();

const Player = (name, mark) => ({ name, mark });

const Game = (() => {
    let player1;
    let player2;
    let currentPlayer;
    const winningCombinations = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    const startGame = (p1Name, p2Name) => {
        player1 = Player(p1Name || "Player 1", "X");
        player2 = Player(p2Name || "Player 2", "O");
        currentPlayer = player1;
        Gameboard.resetBoard();
        DisplayController.renderBoard();
        DisplayController.updateTurn(currentPlayer.name);
        DisplayController.clearResult();
    };

    const playTurn = (index) => {
        if (Gameboard.setMark(index, currentPlayer.mark)) {
            DisplayController.renderBoard();
            if (checkWin()) {
                DisplayController.showResult(`${currentPlayer.name} wins!`);
                return;
            }
            if (checkTie()) {
                DisplayController.showResult(`It's a tie!`);
                return;
            }
            currentPlayer = currentPlayer === player1 ? player2 : player1;
            DisplayController.updateTurn(currentPlayer.name);
        }
    };

    const checkWin = () => {
        const board = Gameboard.getBoard();
        return winningCombinations.some(comb =>
            comb.every(index => board[index] === currentPlayer.mark)
        );
    };

    const checkTie = () => {
        return Gameboard.getBoard().every(square => square !== "");
    };

    return { startGame, playTurn };
})();

const DisplayController = (() => {
    const boardContainer = document.getElementById("gameboard");
    const turnDisplay = document.getElementById("current-turn");
    const resultDisplay = document.getElementById("game-result");

    const renderBoard = () => {
        boardContainer.innerHTML = "";
        Gameboard.getBoard().forEach((mark, index) => {
            const square = document.createElement("div");
            square.classList.add("square");
            if (mark) square.textContent = mark;
            square.addEventListener("click", () => Game.playTurn(index));
            boardContainer.appendChild(square);
        });
    };

    const updateTurn = (name) => {
        turnDisplay.textContent = `${name}'s turn`;
    };

    const showResult = (text) => {
        resultDisplay.textContent = text;
    };

    const clearResult = () => {
        resultDisplay.textContent = "";
    };

    return { renderBoard, updateTurn, showResult, clearResult };
})();

document.getElementById("start-game").addEventListener("click", () => {
    const p1 = document.getElementById("player1-name").value;
    const p2 = document.getElementById("player2-name").value;
    Game.startGame(p1, p2);
});

document.getElementById("restart-game").addEventListener("click", () => {
    const p1 = document.getElementById("player1-name").value;
    const p2 = document.getElementById("player2-name").value;
    Game.startGame(p1, p2);
});