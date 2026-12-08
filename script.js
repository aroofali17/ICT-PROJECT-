const wordDisplay = document.querySelector(".Word-Display");
const hintText = document.querySelector(".hint-text b");
const guessesText = document.querySelector(".Guesses b");
const keyboardButtons = document.querySelectorAll(".keyboard button");
const hangmanImage = document.querySelector(".hangman-box img");
const modal = document.querySelector(".game-modal");
const modalHeading = modal.querySelector(".modal-content h4");
const modalWord = modal.querySelector(".modal-content p b");
const modalImage = modal.querySelector(".modal-content img");
const playAgainButton = modal.querySelector(".play-again");
const startScreen = document.querySelector(".start-screen");
const startButton = document.querySelector(".start-play");

const words = [
    { word: "banana", hint: "A long yellow fruit with a peel." },
    { word: "lion", hint: "Known as the king of the jungle." },
    { word: "river", hint: "Flowing water that runs to the sea." },
    { word: "mountain", hint: "A very tall natural peak of rock." },
    { word: "pillow", hint: "You rest your head on it in bed." },
    { word: "guitar", hint: "A stringed instrument you strum." },
    { word: "elephant", hint: "The largest land animal, with a trunk." },
    { word: "rainbow", hint: "Colorful arc seen after rain and sun." },
    { word: "pencil", hint: "Used for writing and can be erased." },
    { word: "desert", hint: "A dry, sandy place with very little rain." },
    { word: "pizza", hint: "A round Italian dish with cheese on top." },
    { word: "bridge", hint: "Lets you cross over water or a road." },
    { word: "dolphin", hint: "A smart sea mammal that jumps and clicks." },
    { word: "window", hint: "Glass opening in a wall that lets in light." },
    { word: "cricket", hint: "A bat-and-ball sport, also a chirping insect." },
    { word: "thunder", hint: "The loud sound that follows lightning." },
    { word: "mirror", hint: "Shows your reflection." },
    { word: "pumpkin", hint: "A big orange vegetable carved at Halloween." },
    { word: "island", hint: "Land completely surrounded by water." },
    { word: "keyboard", hint: "You type on it to use a computer." },
    { word: "penguin", hint: "A black and white bird that cannot fly but swims." },
    { word: "volcano", hint: "A mountain that can erupt with lava." },
    { word: "umbrella", hint: "Keeps you dry when it rains." },
    { word: "giraffe", hint: "The tallest animal, with a very long neck." },
    { word: "compass", hint: "Its needle always points north." },
    { word: "honey", hint: "Sweet golden food made by bees." },
    { word: "castle", hint: "A big fortified home for kings and queens." },
    { word: "rocket", hint: "A vehicle that travels into space." },
    { word: "garden", hint: "A place where flowers and vegetables grow." },
    { word: "monkey", hint: "A playful animal that loves climbing and bananas." },
    { word: "battery", hint: "Stores power for phones and remotes." },
    { word: "bicycle", hint: "A two-wheeled ride powered by pedaling." },
    { word: "forest", hint: "A large area covered with trees." },
    { word: "chocolate", hint: "A sweet treat made from cocoa." },
    { word: "camera", hint: "Used to take photos." },
    { word: "eagle", hint: "A powerful bird with sharp eyesight." },
    { word: "lantern", hint: "A portable light you can carry." },
    { word: "galaxy", hint: "A huge system of stars, like the Milky Way." },
    { word: "sandwich", hint: "Food made with fillings between slices of bread." },
    { word: "whistle", hint: "Makes a sharp sound when you blow into it." }
];

const maxGuesses = 6;
let secretWord = "";
let wrongGuesses = 0;
let foundLetters = [];

function startGame() {
    const randomIndex = Math.floor(Math.random() * words.length);
    secretWord = words[randomIndex].word;
    hintText.textContent = words[randomIndex].hint;

    wrongGuesses = 0;
    foundLetters = [];
    guessesText.textContent = wrongGuesses + " / " + maxGuesses;
    hangmanImage.src = "hangman_0.svg";
    modal.classList.remove("show", "won");

    wordDisplay.innerHTML = "";
    for (let i = 0; i < secretWord.length; i++) {
        const li = document.createElement("li");
        li.className = "letter";
        wordDisplay.appendChild(li);
    }

    for (let i = 0; i < keyboardButtons.length; i++) {
        keyboardButtons[i].disabled = false;
        keyboardButtons[i].classList.remove("correct", "wrong");
    }
}

function endGame(won) {
    if (won) {
        modalHeading.textContent = "You Won!";
        modalImage.src = "hangman_0.svg";
    } else {
        modalHeading.textContent = "Game Over!";
        modalImage.src = "hangman_" + maxGuesses + ".svg";
    }
    modalWord.textContent = secretWord;
    modal.classList.toggle("won", won);

    // Lock the keyboard, then show the modal after a short pause
    for (let i = 0; i < keyboardButtons.length; i++) {
        keyboardButtons[i].disabled = true;
    }
    setTimeout(function () {
        modal.classList.add("show");
    }, 700);
}

for (let i = 0; i < keyboardButtons.length; i++) {
    const button = keyboardButtons[i];

    button.addEventListener("click", function () {
        const clickedLetter = button.textContent.toLowerCase();
        button.disabled = true;

        const allSlots = wordDisplay.querySelectorAll("li");
        let letterFound = false;

        for (let j = 0; j < secretWord.length; j++) {
            if (secretWord[j] === clickedLetter) {
                allSlots[j].textContent = clickedLetter;
                allSlots[j].classList.add("guessed");
                button.classList.add("correct");
                foundLetters.push(clickedLetter);
                letterFound = true;
            }
        }

        if (!letterFound) {
            wrongGuesses = wrongGuesses + 1;
            guessesText.textContent = wrongGuesses + " / " + maxGuesses;
            hangmanImage.src = "hangman_" + wrongGuesses + ".svg";
            button.classList.add("wrong");

            // Restart the shake animation
            hangmanImage.classList.remove("shake");
            void hangmanImage.offsetWidth;
            hangmanImage.classList.add("shake");
        }

        if (wrongGuesses >= maxGuesses) {
            endGame(false);
            return;
        }

        let allRevealed = true;
        for (let j = 0; j < allSlots.length; j++) {
            if (allSlots[j].textContent === "") {
                allRevealed = false;
            }
        }

        if (allRevealed) {
            endGame(true);
        }
    });
}

playAgainButton.addEventListener("click", startGame);

// Start screen: pick a fresh word and reveal the game when Play is clicked
startButton.addEventListener("click", function () {
    startGame();
    startScreen.classList.add("hide");
});

startGame();