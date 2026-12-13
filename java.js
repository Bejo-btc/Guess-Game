const gameName = "Guess The Word"
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;

// =====================Game settings =====================
let numberOfLetters = 6;
let numberOfTrys = 6;
let currentTry = 1;
let numberOfHints = 2;

// =====================Create random words===================== 
let wordtoGuess = ""
const words = ["banana", "orange", "rabbit", "pencil", "school", "winter", "turtle"];
wordtoGuess = words[Math.floor(Math.random() * words.length)]
// ==============================================================


let massegeArea = document.querySelector(".massege")

let hint = document.querySelector(".hint span")
let getHintButton = document.querySelector(".hint")

getHintButton.addEventListener("click", getHints)
hint.innerHTML = `${numberOfHints}`



// =====================getinputs=====================
function getInputs() {
   let inputsContiner = document.querySelector(".inputs");
   for (let i = 1; i <= numberOfTrys; i++) {
      let tryDiv = document.createElement("div");
      tryDiv.innerHTML = `<span>Try${i}</span>`;
      tryDiv.classList.add(`Try${i}`)
      if (i != 1) tryDiv.classList.add("disabled-inputs")
      for (let j = 1; j <= numberOfLetters; j++) {
         let newInput = document.createElement("input")
         newInput.type = "text"
         newInput.id = `guess-${i}-letter${j}`
         newInput.setAttribute("maxlength", "1")
         tryDiv.appendChild(newInput)
      }

      inputsContiner.appendChild(tryDiv)
   }



   // focus on the first element
   inputsContiner.children[0].children[1].focus()

   //  disable all inputs excpt the first 
   const disabledInputs = document.querySelectorAll(".disabled-inputs input")
   disabledInputs.forEach((input) => (input.disabled = true))

   const inputs = document.querySelectorAll("input");

   inputs.forEach((input, index) => {
      input.addEventListener("input", function () {
         this.value = this.value.toUpperCase();

         const next = inputs[index + 1];
         if (this.value && next && next.parentElement === this.parentElement) {
            next.focus();
         }
      });

      // arrow keys
      input.addEventListener("keydown", function (e) {
         if (e.key === "ArrowRight") {
            const next = inputs[index + 1];
            if (next && !next.disabled) next.focus();
         }
         if (e.key === "ArrowLeft") {
            const prev = inputs[index - 1];
            if (prev && !prev.disabled) prev.focus();
         }
      });
   });

}
// ==========================================
const guessButton = document.querySelector(".check")
guessButton.addEventListener("click", handelguess)


console.log(wordtoGuess);

function handelguess() {
   let successGuess = true;

   for (let i = 1; i <= numberOfLetters; i++) {
      let inputFailed = document.querySelector(`#guess-${currentTry}-letter${i}`)
      let letter = inputFailed.value.toLowerCase()
      let realaletter = wordtoGuess[i - 1]

      // Game logic
      if (letter === realaletter) {
         inputFailed.classList.add("in-place")
      } else if (wordtoGuess.includes(letter) && letter !== "") {
         inputFailed.classList.add("not-in-place")
         successGuess = false

      } else {
         successGuess = false
         inputFailed.classList.add("no")
      }
   }
   // if user win 
   if (successGuess) {
      let allTrys = document.querySelectorAll(".inputs > div")
      allTrys.forEach((tryDiv) => {
         tryDiv.classList.add("disabled-inputs")
         massegeArea.innerHTML = `You win the word is <span>${wordtoGuess}</span>`

         guessButton.disabled = true;

      });
   } else {
      // disable current try and move to the next one 
      document.querySelector(`.Try${currentTry}`).classList.add("disabled-inputs")
      let cuurentTryInput = document.querySelectorAll(`.Try${currentTry} input`)
      cuurentTryInput.forEach((input) => (input.disabled = true))

      currentTry++;
      successGuess = false;
      // make input active => not disable
      let nextTryInput = document.querySelectorAll(`.Try${currentTry} input`)
      nextTryInput.forEach((input) => (input.disabled = false))
      // div elment
      let el = document.querySelector(`.Try${currentTry} `)
      if (el) {
         el.classList.remove("disabled-inputs")
         el.children[1].focus()
      } else {
         guessButton.disabled = true
         massegeArea.innerHTML = `You lose the word is <span>${wordtoGuess}</span>`
      }
   }

}
// =====================handleHints=====================
function getHints() {
   if (numberOfHints > 0) {
      numberOfHints--;
      hint.innerHTML = `${numberOfHints}`
   }
   if (numberOfHints === 0) {
      getHintButton.disabled = true;
   }
   // inputs that does not have disabled class
   const emptyEnabled = document.querySelectorAll("input:not([disabled])")
   // the empty inputs in the current try
   let emptyEnabledInputs = Array.from(emptyEnabled).filter((input) => input.value == "")

   if (emptyEnabledInputs.length > 0) {
      // random index => number 
      const randomIndex = Math.floor(Math.random() * emptyEnabledInputs.length)
      // random input => = input field 
      const randomInput = emptyEnabledInputs[randomIndex]
      const inputToFill = Array.from(emptyEnabled).indexOf(randomInput)
      if (inputToFill !== -1) {
         randomInput.value = wordtoGuess[inputToFill].toUpperCase();
      }
   }
}
// ==========================================


// ===========handle backspace=====================
function handelBackspace(event) {
   if (event.key === "Backspace") {
      let inputs = document.querySelectorAll("input:not([disabled])")
      let currentIndex = Array.from(inputs).indexOf(document.activeElement)
      let currentInput = inputs[currentIndex]
      let prevInput = inputs[currentIndex - 1]
      currentInput.value = "";
      prevInput.value = ""
      prevInput.focus()


   }
}
document.addEventListener("keydown", handelBackspace)
// ==========================================

window.onload = function () {
   getInputs()
}


