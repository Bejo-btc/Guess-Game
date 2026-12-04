const gameName = "Guess The Word"
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;


let numberOfLetters = 6;
let numberOfTrys = 6;
let currentTry = 1;

function getInputs() {
     let inputsContiner = document.querySelector(".inputs");
   for (let i = 1; i <= numberOfTrys; i++) {
      let tryDiv = document.createElement("div");
      tryDiv.innerHTML = `<span>Try${i}</span>`;
      tryDiv.classList.add(`Try${i}`)
      if (i != 1) tryDiv.classList.add("disabled-inputs")
      for (let j = 1; j <= numberOfLetters; j++) {
         let newInput = document.createElement("input")
         newInput.type="text"
         newInput.id = `guess-${i}-letter${j}`
         newInput.setAttribute("maxlength","1")
         tryDiv.appendChild(newInput)
      }
      
      inputsContiner.appendChild(tryDiv)
   }
   inputsContiner.children[0].children[1].focus()
   
   //  disable all inputs excpt the first 
const disabledInputs = document.querySelectorAll(".disabled-inputs input")
disabledInputs.forEach((input) => (input.disabled = true))
}


window.onload = function () {
   getInputs()
}


