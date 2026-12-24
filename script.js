//Main function
const container = document.querySelector('.container');
const black = document.querySelector(".black");
const random = document.querySelector(".random");
const shading = document.querySelector(".shading");
let drawingMode = "black";
random.addEventListener("click", () => drawingMode = "random");
black.addEventListener("click", () => drawingMode = "black");
shading.addEventListener("click", () => drawingMode = "shading");
function colorEvent(event) {
    const square = event.currentTarget;
    if (event.buttons === 1) {
        if (drawingMode !== "shading") {
            square.style.opacity = 1;
            square.dataset.visits = 0;
        }
        if (drawingMode === "black") square.style.backgroundColor = "black";
        else if (drawingMode === "random") square.style.backgroundColor = randomizeColor();
        else if (drawingMode === "shading") {
            square.style.backgroundColor = "black";
            square.style.opacity = Math.min(0.1 + 0.1 * square.dataset.visits, 1);
            square.dataset.visits++;
        }
    }
}
function createGrid(nOfSquares) {
    const containerWidth = container.clientWidth;
    const size = containerWidth / nOfSquares;
    for (let i = 0; i < nOfSquares * nOfSquares; i++) {
        const squareDiv = document.createElement("div");
        squareDiv.classList.add("grid");
        squareDiv.style.width = `${size}px`;
        squareDiv.style.height = `${size}px`;
        squareDiv.dataset.visits = 0;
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

//Generate a new Grid when clicking "Create Grid" button or when pressing "Enter"
function generateGrid() {
    if (input.valueAsNumber < 1 || input.valueAsNumber > 100) {
        warning.textContent = "Please enter a number within the range."
        warning.hidden = false;
    }
    else {
        if (!Number.isInteger(input.valueAsNumber)) {
            warning.textContent = "The size must be an integer!";
            warning.hidden = false;
        }
        else {
            container.replaceChildren();
            warning.hidden = true;
            createGrid(input.valueAsNumber);
        }
    }
}
create.addEventListener("click", generateGrid);
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.repeat) generateGrid();
})

function randomizeColor() {
    return `rgb(${Math.floor(Math.random() * 256)}, 
    ${Math.floor(Math.random() * 256)},
    ${Math.floor(Math.random() * 256)})`;
}

//Reset
reset.addEventListener("click", () => {
    const squares = document.querySelectorAll(".grid");
    squares.forEach(element => {
        element.style.backgroundColor = "";
        element.style.opacity = 1;
        element.dataset.visits = 0;
    });
});
