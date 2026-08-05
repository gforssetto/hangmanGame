class HangmanGame {
    constructor() {
        this.selectedWord = null
        this.letters = []
        this.hiddenWord = []
        this.guessedLetters = []
        this.errorCount = 0
        this.maximumGuesses = 6
    }

    hasWon() {

        if (this.hiddenWord.includes("_")) {
            return false
        } else {
            return true
        }

    }

    hasLost() {
        if (this.errorCount >= this.maximumGuesses) {
            return true
        } else {
            return false
        }

    }

    selectRandomWord(words) {
        const randomIndex = Math.floor(Math.random() * words.length)

        this.selectedWord = words[randomIndex]
        console.log(this.selectedWord)
    }

    createHiddenWord() {
        this.letters = this.selectedWord.word.split("")

        this.hiddenWord = []

        this.letters.forEach(() => {
            this.hiddenWord.push("_")
        })
    }

    checkLetter(letter) {
        this.guessedLetters.push(letter)

        if (this.letters.includes(letter)) {
            this.letters.forEach((currentLetter, index) => {
                if (currentLetter === letter) {
                    console.log(index)
                    this.hiddenWord[index] = letter
                }
            })

            return true
        }

        this.errorCount++

        return false
    }

    hasGuessedLetter(letter) {
        return this.guessedLetters.includes(letter)
    }

    reset() {
        this.selectedWord = null
        this.letters = []
        this.hiddenWord = []
        this.guessedLetters = []
        this.errorCount = 0
    }
}