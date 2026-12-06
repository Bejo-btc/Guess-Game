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



   // focus on the first element
   inputsContiner.children[0].children[1].focus()
   
   //  disable all inputs excpt the first 
const disabledInputs = document.querySelectorAll(".disabled-inputs input")
disabledInputs.forEach((input) => (input.disabled = true))

const inputs = document.querySelectorAll("input");

inputs.forEach((input, index) => {
   // typing: uppercase + move forward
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
         e.preventDefault();
         const next = inputs[index + 1];
         if (next && !next.disabled) next.focus();
      }
      if (e.key === "ArrowLeft") {
         e.preventDefault();
         const prev = inputs[index - 1];
         if (prev && !prev.disabled) prev.focus();
      }
   });
});

}


window.onload = function () {
   getInputs()
}


