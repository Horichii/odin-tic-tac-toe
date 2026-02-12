//data module
const gameBoard = (function() {
    const board = ["", "", "", "", "", "", "", "", ""];
    // console.log(board.length);

    const getBoard = () => board;
    const setField = (index, sign) => {
        if (board[index] !== "") return false;
        board[index] = sign;
        return true;
    }

    const resetBoard = () => {
        for (let i = 0; i < board.length; i++) {
            board[i] = "";
        }
    };
    return {getBoard, setField, resetBoard}
})();

//factory
const createPlayer = function(name, marker) {
    return { name, marker};
}

// console.log(createPlayer("test", "X"));

//game flow
const gameController = (function() {
    let gameOver = false;
    let players = [];
    let activePlayer; 
    const displayMsg = document.querySelector(".display-message"); 

    const checkWin = (player) => {
        const b = gameBoard.getBoard();
        const winConditions = [
            [0,1,2],[3,4,5],[6,7,8],
            [0,3,6],[1,4,7],[2,5,8],
            [0,4,8],[2,4,6]
        ];
        return winConditions.some(comb =>
            comb.every(index => b[index] === player.marker)
        );
    };

    const startGame = (name1, name2) => {
        players = [
            createPlayer(name1, "X"),
            createPlayer(name2, "O")
        ];
        activePlayer = players[0];
        gameOver = false;
        console.log(players);
        displayMsg.textContent = `Game Started! It is ${activePlayer.name}'s turn.`;
    };

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
        displayMsg.textContent = `It's ${activePlayer.name}'s turn`;
    };

    const playRound = (index) => {
        if (gameOver) return; 

        // mark board
        const moveSuccessful = gameBoard.setField(index, activePlayer.marker);
        // If marked alr, stop
        if (!moveSuccessful) return;
        displayController.render();
        // Check Win
        if (checkWin(activePlayer)) {
            gameOver = true;
            displayMsg.textContent = `${activePlayer.name} Wins!`;
            return;
        }
        //switch
        switchPlayerTurn();
    };

    const reset = () => {
        gameBoard.resetBoard();
        activePlayer = players[0];
        gameOver = false;
        displayMsg.textContent = `It's ${activePlayer.name}'s turn`;
    };

    return {reset, playRound, startGame}
})();

//display
const displayController = (function() {

    const gameBoardContainer = document.querySelector(".gameboard");
    const restartGameBtn = document.querySelector("#restart-btn")
    const startForm = document.querySelector("#start-form");

    startForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name1 = document.querySelector("#player1-name").value.trim();
        const name2 = document.querySelector("#player2-name").value.trim();

        gameController.startGame(name1, name2);
        render();

        startForm.style.display = "none";
    });

    restartGameBtn.addEventListener("click", () => {
        gameController.reset();
        render();
    })

    const render = () => {
        gameBoardContainer.innerHTML = "";

        gameBoard.getBoard().forEach((element, index) => {
            const squareCell = document.createElement("button");
            squareCell.classList.add("cell");
            squareCell.textContent = element;
            squareCell.addEventListener("click", () => {
                gameController.playRound(index);
            })
            gameBoardContainer.append(squareCell);
        });
    }
    return {render}
})();


