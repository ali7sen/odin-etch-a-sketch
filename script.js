
const container = document.querySelector('.container');
function createGrid(nOfSquares){
    function colorEvent(event){
            if(event.buttons === 1){
            event.currentTarget.classList.add("colored");
            }
        }
    const containerWidth = container.clientWidth;
    const size = containerWidth/nOfSquares;
    for(let i = 0; i < nOfSquares * nOfSquares; i++){
        const squareDiv = document.createElement("div");
        squareDiv.classList.add("grid");
        squareDiv.style.width = `${size}px`;
        squareDiv.style.height = `${size}px`;
        container.appendChild(squareDiv);


        squareDiv.addEventListener("mouseover", colorEvent);
        squareDiv.addEventListener("mousedown", colorEvent);
    }
}

const input = document.querySelector("input");
const create = document.querySelector(".create");
const reset = document.querySelector(".reset");
const warning = document.createElement("p");
warning.hidden = true;
container.before(warning);

create.addEventListener("click", () => {
    if (input.valueAsNumber < 1 || input.valueAsNumber > 100){
        warning.textContent = "Please enter a number within the range."
        warning.hidden = false;
    }  
    else{
        if(!Number.isInteger(input.valueAsNumber)){
            warning.textContent = "The size must be an integer!";
            warning.hidden = false;
        }
        else{
        container.replaceChildren();
        warning.hidden = true;
        createGrid(input.valueAsNumber);
        }
    }
});

reset.addEventListener("click", () => {
    const coloredSquares = document.querySelectorAll(".colored");
    coloredSquares.forEach(element => element.classList.remove("colored"));
});