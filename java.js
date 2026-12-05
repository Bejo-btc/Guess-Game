const gameName = "Guess The Word"
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;


let numberOfLetters = 6;
let numberOfTrys = 6
let curentTry = 1

function getInputs() {
   let inputsContiner = document.querySelector(".inputs");
   // genarate all trys
   for (let i = 1; i <= numberOfTrys; i++) {
      let tryDiv = document.createElement("div");
      tryDiv.innerHTML = `<span>Try${i}</span>`
      tryDiv.classList.add(`Try${i}`)
      if (i != 1) tryDiv.classList.add("disabled-inputs")
      // genarate all inputs
      for (let j = 1; j <= numberOfLetters; j++) {
         let newInput = document.createElement("input")
         newInput.type = "text"
         newInput.id = `guess-${i}-letter${j} `
         newInput.setAttribute("maxlength", "1")
         tryDiv.appendChild(newInput)
      }
      inputsContiner.appendChild(tryDiv)
   }



   // focus on the first element
   inputsContiner.children[0].children[1].focus()

   //  disale all inputs excpt the first 
   const disaledinputs = document.querySelectorAll(".disabled-inputs input")
   disaledinputs.forEach((input) => (input.disabled = true))

   const inputs = document.querySelectorAll("input")
   inputs.forEach((input, index) => {
      input.addEventListener("input", function () {
         this.value = this.value.toUpperCase();

         // move to the next input after typing a letter
         inputs.forEach((input, index) => {
            input.addEventListener("keydown", function () {
               const nextInput = inputs[index + 1];
               if (nextInput) nextInput.focus();
            })
         })
      });
   });


   inputs.forEach((input, index) => {
      input.addEventListener("keydown", function (e) {
         if (e.key === "ArrowRight") {
            const currentInput = inputs[index + 1]
            if (currentInput) currentInput.focus();
         }
         if (e.key === "ArrowLeft") {
            const prevInput = inputs[index - 1]
            if (prevInput) prevInput.focus();
         }

      })
   })

}



window.onload = function () {
   getInputs()
}


