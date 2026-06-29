// keyboard.js

const keyboardLayout = [
    "QWERTYUIOP",
    "ASDFGHJKL",
    "ENTERZXCVBNMBACK"
];

function initializeKeyboard() {

    createKeyboard();

    document.addEventListener("keydown", handleKeyPress);
}

// ----------------------
// Create Keyboard
// ----------------------

function createKeyboard() {

    const keyboard = document.getElementById("keyboard");

    keyboard.innerHTML = "";

    keyboardLayout.forEach(row => {

        const rowDiv = document.createElement("div");

        rowDiv.classList.add("keyboard-row");

        if (row === "ENTERZXCVBNMBACK") {

            const enterBtn = createKeyButton("ENTER");
            rowDiv.appendChild(enterBtn);

            "ZXCVBNM".split("").forEach(letter => {

                rowDiv.appendChild(createKeyButton(letter));

            });

            const backBtn = createKeyButton("⌫");

            backBtn.dataset.key = "Backspace";

            rowDiv.appendChild(backBtn);

        }

        else {

            row.split("").forEach(letter => {

                rowDiv.appendChild(createKeyButton(letter));

            });

        }

        keyboard.appendChild(rowDiv);

    });

}

// ----------------------
// Create One Button
// ----------------------

function createKeyButton(label) {

    const button = document.createElement("button");

    button.classList.add("key");

    button.textContent = label;

    if (label === "ENTER") {
        button.dataset.key = "Enter";
    } else {
        button.dataset.key = label;
    }

    button.addEventListener("click", () => {

        simulateKeyPress(button.dataset.key);

    });

    return button;

}

// ----------------------
// Mouse Click -> Keyboard
// ----------------------

function simulateKeyPress(key) {

    if (key === "⌫")
        key = "Backspace";

    handleKeyPress({
        key: key
    });

}

// ----------------------
// Keyboard Input
// ----------------------

function handleKeyPress(event) {

    if (gameState.gameOver) return;

    const key = event.key;

    if (/^[a-zA-Z]$/.test(key)) {

        addLetter(key.toUpperCase());

    }

    else if (key === "Backspace") {

        deleteLetter();

    }

    else if (key === "Enter") {

        checkWord();

    }

}