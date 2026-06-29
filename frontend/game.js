// game.js

// ----------------------
// Game State
// ----------------------
const gameState = {
    targetWord: "APPLE",
    currentRow: 0,
    currentCol: 0,
    gameOver: false,
    won: false
};

// ----------------------
// Add Letter
// ----------------------
function addLetter(letter) {

    if (gameState.gameOver) return;

    if (gameState.currentCol >= 5) return;

    const tile = document.getElementById(
        `${gameState.currentRow}-${gameState.currentCol}`
    );

    tile.textContent = letter;

    gameState.currentCol++;
}

// ----------------------
// Delete Letter
// ----------------------
function deleteLetter() {

    if (gameState.gameOver) return;

    if (gameState.currentCol === 0) return;

    gameState.currentCol--;

    const tile = document.getElementById(
        `${gameState.currentRow}-${gameState.currentCol}`
    );

    tile.textContent = "";
}

// ----------------------
// Read Guess
// ----------------------
function getGuess() {

    let guess = "";

    for (let col = 0; col < 5; col++) {

        const tile = document.getElementById(
            `${gameState.currentRow}-${col}`
        );

        guess += tile.textContent;
    }

    return guess;
}

// ----------------------
// Check Guess
// ----------------------
function checkWord() {

    if (gameState.gameOver) return;

    if (gameState.currentCol < 5) return;

    const guess = getGuess();

    // Color tiles
    for (let i = 0; i < 5; i++) {

        const tile = document.getElementById(
            `${gameState.currentRow}-${i}`
        );

        const letter = guess[i];

        if (letter === gameState.targetWord[i]) {

            tile.style.backgroundColor = "#6aaa64";

        }
        else if (gameState.targetWord.includes(letter)) {

            tile.style.backgroundColor = "#c9b458";

        }
        else {

            tile.style.backgroundColor = "#787c7e";

        }
    }

    // ----------------------
    // WIN
    // ----------------------

    if (guess === gameState.targetWord) {

        gameState.gameOver = true;
        gameState.won = true;

        setTimeout(() => {
            alert("🎉 Congratulations! You guessed the word!");
        }, 200);

        return;
    }

    // Move to next row
    gameState.currentRow++;
    gameState.currentCol = 0;

    // ----------------------
    // LOSE
    // ----------------------

    if (gameState.currentRow === 6) {

        gameState.gameOver = true;

        setTimeout(() => {
            alert(
                `Game Over!\n\nThe word was ${gameState.targetWord}`
            );
        }, 200);
    }

}