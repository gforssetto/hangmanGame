class HangmanGame {
    constructor() {
        this.selectedWord = null
        this.letters = []
        this.hiddenWord = []
        this.guessedLetters = []
        this.errorCount = 0
        this.maximumGuesses = 6
    }

    selectRandomWord(words) {
        const randomIndex = Math.floor(Math.random() * words.length)

        this.selectedWord = words[randomIndex]
    }

    createHiddenWord() {
        this.letters = this.selectedWord.word.split("")

        this.hiddenWord = []

        this.letters.forEach(() => {
            this.hiddenWord.push("_")
        })
    }

    reset() {
        this.selectedWord = null
        this.letters = []
        this.hiddenWord = []
        this.guessedLetters = []
        this.errorCount = 0
    }
}