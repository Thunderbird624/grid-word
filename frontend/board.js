// board.js

const board = document.getElementById("game-board");

function createBoard() {

    for (let row = 0; row < 6; row++) {

        for (let col = 0; col < 5; col++) {

            const tile = document.createElement("div");

            tile.classList.add("tile");

            tile.id = `${row}-${col}`;

            board.appendChild(tile);
        }
    }

}