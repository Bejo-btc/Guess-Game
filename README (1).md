# Guess The Word

A simple word-guessing game built with HTML, CSS, and vanilla JavaScript. A random 6-letter word is chosen, and you have 6 tries to guess it. After each try, the letters are colored to show how close you were.

## How to Play

1. A secret 6-letter word is picked at random.
2. Type your guess in the boxes of the current row (one letter per box).
3. Click **Check Word** to submit your guess.
4. Use the colors to improve your next guess.
5. Guess the word within 6 tries to win. If you run out of tries, the game shows the answer.

## Color Guide

| Color  | Meaning                                         |
| ------ | ----------------------------------------------- |
| Orange | Correct letter in the correct place             |
| Green  | The letter is in the word, but in the wrong place |
| Dark   | The letter is not in the word                   |

## Features

- Random word selected from a built-in list
- 6 tries, 6 letters per word
- Colored feedback after each try
- Auto-focus moves to the next box as you type
- Arrow keys (left and right) to move between boxes
- **Hint button** that fills in one random empty box (2 hints per game)
- Win and lose messages that reveal the word
- Check button is disabled when the game ends

## Getting Started

No installation is needed.

1. Download or clone the project:
   ```bash
   git clone https://github.com/Bejo-btc/Guess-Game.git
   cd Guess-Game
   ```
2. Open `index.html` in your browser.

## Project Structure

```
Guess-Game/
├── index.html   # Page structure
├── style.css    # Styling and color classes
├── script.js    # Game logic
└── README.md
```

## Customization

You can change the game settings at the top of `script.js`:

```javascript
let numberOfLetters = 6;  // letters per word
let numberOfTrys = 6;     // number of tries
let numberOfHints = 2;    // hints available
```

To change the words, edit the `words` array:

```javascript
const words = ["banana", "orange", "rabbit", "pencil", "school", "winter", "turtle"];
```

> **Note:** If you change `numberOfLetters`, make sure every word in the list has exactly that many letters.

## How It Works

- `getInputs()` builds the rows of input boxes and sets up typing and arrow-key behavior.
- `handelguess()` compares each letter with the secret word, adds the color classes, and moves to the next try (or ends the game).
- `getHints()` reveals the correct letter in a random empty box of the current try.

## Known Limitations

- Words with repeated letters (like "banana") can show more orange/green letters than the word actually contains.
- Typing a partial or empty guess is still accepted when you click Check.

## Ideas for Improvement

- Prevent submitting an incomplete word
- Handle repeated letters correctly
- Add a "Play Again" button
- Add a larger word list or difficulty levels
- Add a keyboard shortcut (Enter) to check the word

## Technologies

- HTML5
- CSS3 (including CSS nesting)
- JavaScript (ES6)

## License

This project is free to use for learning and personal projects.
