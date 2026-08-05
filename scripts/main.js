const game = new HangmanGame()

let words = []

fetch("./data/words.json")
    .then(function (response) {
        return response.json()
    })
    .then(function (data) {
        words = data
        startGame()
    })
    .catch(function (error) {
        console.error("Error loading words:", error)
        showMessage("The words could not be loaded.", "error")
    })

function startGame() {

    game.reset()

    game.selectRandomWord(words)

    game.createHiddenWord()

    resetGameDisplay(game.maximumGuesses)
    updateHint(game.selectedWord.hint)
    updateWordDisplay(game.hiddenWord)

}

function isValidLetter(letter) {
    return /^[a-z]$/.test(letter)
}

$("#guessForm").submit(function (event) {
    event.preventDefault()
    clearMessage()

    const letter = $letterInput.val().toLowerCase()

    if (!isValidLetter(letter)) {
        showMessage("Please enter a letter.", "error")

        clearLetterInput()
        focusLetterInput()
        return
    }

    if (game.hasGuessedLetter(letter)) {
        showMessage("You already guessed that letter.", "error")
        clearLetterInput()
        focusLetterInput()
        return
    }

    const correctGuess = game.checkLetter(letter)

    updateWordDisplay(game.hiddenWord)
    updateHangmanImage(game.errorCount)
    updateIncorrectGuessCount(game.errorCount)
    updateGuessedLetters(game.guessedLetters)

    if (game.hasWon()) {
        disableGuessing()

        showPlayAgainButton()

        showMessage("Congratulations! You won!", "success")

        return
    }

    if (game.hasLost()) {

        disableGuessing()

        showPlayAgainButton()

        showMessage(`Game Over! The word was "${game.selectedWord.word}".`, "error")

        return

    }

    if (correctGuess) {
        showMessage("Correct guess!", "success")
    } else {
        showMessage("Incorrect guess.", "error")
    }



    clearLetterInput()
    focusLetterInput()

    console.log(letter)
})

$("#playAgainButton").click(function () {
    console.log("Play Again clicked")

    startGame()
})