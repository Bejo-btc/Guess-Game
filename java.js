const gameName = "Guess The Word"
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;


let numberOfLetters = 6;
let numberOfTrys = 6
let curentTry = 1

function getInputs() {
   for (let i = 1; i <= numberOfTrys; i++) {
      let inputsContiner = document.querySelector(".inputs");
      let tryDiv = document.createElement("div");
      tryDiv.innerHTML = `<span>Try${i}</span>`
      tryDiv.classList.add(`Try${i}`)
      if (i != 1) tryDiv.classList.add("disabled-inputs")
      for (let j = 1; j < numberOfLetters; j++) {
         let newInput = document.createElement("input")
         newInput.id = `{guess-${i}-letter${j}}`
         newInput.setAttribute("maxlength", "1")
         tryDiv.appendChild(newInput)
      }
      inputsContiner.appendChild(tryDiv)
   }
   inputsContiner.children[0].children[1].focus()
}
//  disale all inputs excpt the first 
const disabledInputs = document.querySelectorAll(".disabled-inputs input")
disabledInputs.forEach((input) => (input.disabled = true))





window.onload = function () {
   getInputs()
}


