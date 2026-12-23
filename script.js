function createGrid(nOfSquares){
    const container = document.querySelector('.container');
    for(let i = 0; i < nOfSquares * nOfSquares; i++){
        const squareDiv = document.createElement("div");
        squareDiv.classList.add("grid");
        container.appendChild(squareDiv);
    }
}

createGrid(16);