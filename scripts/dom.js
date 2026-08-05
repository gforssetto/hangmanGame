// jquery DOM selectors
const $wordDisplay = $("#wordDisplay")
const $hintText = $("#hintText")
const $hangmanImage = $("#hangmanImage")
const $incorrectGuessCount = $("#incorrectGuessCount")
const $maximumGuessCount = $("#maximumGuessCount")
const $guessedLetters = $("#guessedLetters")
const $gameMessage = $("#gameMessage")
const $letterInput = $("#letterInput")
const $guessButton = $("#guessButton")
const $playAgainButton = $("#playAgainButton")

// functions to update DOM
function updateWordDisplay(hiddenWord) {

    $wordDisplay.stop(true, true)

    $wordDisplay.hide()

    $wordDisplay.text(hiddenWord.join(" "))

    $wordDisplay.fadeIn(300)

}

function updateHint(hint) {
    $hintText.text(hint)
}

function updateHangmanImage(errorCount) {
    $hangmanImage.attr("src", `./imgs/hangman-${errorCount}.jpg`)
    $hangmanImage.attr(
        "alt",
        `Hangman-${errorCount}`
    )
}

function updateIncorrectGuessCount(errorCount) {
    $incorrectGuessCount.text(errorCount)
}

function updateMaximumGuessCount(maximumGuesses) {
    $maximumGuessCount.text(maximumGuesses)
}

function updateGuessedLetters(letters) {
    if (letters.length === 0) {
        $guessedLetters.text("None")
        return
    }

    $guessedLetters.text(letters.join(", ").toUpperCase())
}

function showMessage(message, messageType = "") {
    $gameMessage.removeClass("success error").text(message)

    if (messageType !== "") {
        $gameMessage.addClass(messageType)
    }
}

function clearMessage() {
    $gameMessage.removeClass("success error").text("")
}

function clearLetterInput() {
    $letterInput.val("")
}

function focusLetterInput() {
    $letterInput.trigger("focus")
}

function disableGuessing() {
    $letterInput.prop("disabled", true)
    $guessButton.prop("disabled", true)
}

function enableGuessing() {
    $letterInput.prop("disabled", false)
    $guessButton.prop("disabled", false)
}

function showPlayAgainButton() {
    $playAgainButton.prop("hidden", false)
}

function hidePlayAgainButton() {
    $playAgainButton.prop("hidden", true)
}

function resetGameDisplay(maximumGuesses) {
    updateHangmanImage(0)
    updateIncorrectGuessCount(0)
    updateMaximumGuessCount(maximumGuesses)
    updateGuessedLetters([])
    clearMessage()
    clearLetterInput()
    enableGuessing()
    hidePlayAgainButton()
    focusLetterInput()
}