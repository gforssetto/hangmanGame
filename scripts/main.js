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
    updateHangmanImage(game.errorCount)

}