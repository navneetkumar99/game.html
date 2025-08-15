let currentPlayer, board, gameActive, mode;
let scores = { X: 0, O: 0, Draw: 0 };

function startGame(selectedMode) {
    mode = selectedMode;
    document.getElementById("menu").style.display = "none";
    document.getElementById("game").style.display = "block";
    resetGame();
}

function goBack() {
    document.getElementById("game").style.display = "none";
    document.getElementById("menu").style.display = "flex";
}

function resetGame() {
    currentPlayer = "X";
    board = Array(9).fill("");
    gameActive = true;
    renderBoard();
    updateStatus();
}

function renderBoard() {
    const gameBoard = document.getElementById("game-board");
    gameBoard.innerHTML = "";
    board.forEach((cell, index) => {
        const cellElement = document.createElement("div");
        cellElement.classList.add("cell");
        if (cell) cellElement.classList.add("taken");
        cellElement.textContent = cell;
        cellElement.addEventListener("click", () => handleCellClick(index));
        gameBoard.appendChild(cellElement);
    });
}

function handleCellClick(index) {
    if (!gameActive || board[index]) return;
    board[index] = currentPlayer;
    renderBoard();
    if (checkWin(currentPlayer)) {
        scores[currentPlayer]++;
        gameActive = false;
        updateStatus(`${currentPlayer} Wins!`);
        updateScores();
    } else if (board.every(cell => cell)) {
        scores.Draw++;
        gameActive = false;
        updateStatus("It's a Draw!");
        updateScores();
    } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        updateStatus();
        if (mode === "pvb" && currentPlayer === "O") {
            setTimeout(botMove, 500);
        }
    }
}

function botMove() {
    // Harder Bot: Try to win or block
    let move = findBestMove();
    board[move] = "O";
    renderBoard();
    if (checkWin("O")) {
        scores["O"]++;
        gameActive = false;
        updateStatus("O Wins!");
        updateScores();
    } else if (board.every(cell => cell)) {
        scores.Draw++;
        gameActive = false;
        updateStatus("It's a Draw!");
        updateScores();
    } else {
        currentPlayer = "X";
        updateStatus();
    }
}

function findBestMove() {
    // Try winning
    for (let i = 0; i < 9; i++) {
        if (!board[i]) {
            board[i] = "O";
            if (checkWin("O")) { board[i] = ""; return i; }
            board[i] = "";
        }
    }
    // Block player
    for (let i = 0; i < 9; i++) {
        if (!board[i]) {
            board[i] = "X";
            if (checkWin("X")) { board[i] = ""; return i; }
            board[i] = "";
        }
    }
    // Take center
    if (!board[4]) return 4;
    // Take corners
    let corners = [0, 2, 6, 8].filter(i => !board[i]);
    if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
    // Else random
    let emptyCells = board.map((v, i) => v ? null : i).filter(v => v !== null);
    return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

function checkWin(player) {
    const wins = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
    return wins.some(combo => combo.every(i => board[i] === player));
}

function updateStatus(message) {
    document.getElementById("status").textContent = message || `${currentPlayer}'s Turn`;
}

function updateScores() {
    document.getElementById("x-score").textContent = scores.X;
    document.getElementById("o-score").textContent = scores.O;
    document.getElementById("draw-score").textContent = scores.Draw;
}