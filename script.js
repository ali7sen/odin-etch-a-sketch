function createGrid(nOfSquares){
    const container = document.querySelector('.container');
    function colorEvent(event){
            if(event.buttons === 1){
            event.currentTarget.classList.add("colored");
            }
        }
    for(let i = 0; i < nOfSquares * nOfSquares; i++){
        const squareDiv = document.createElement("div");
        squareDiv.classList.add("grid");
        container.appendChild(squareDiv);


        squareDiv.addEventListener("mouseover", colorEvent);
        squareDiv.addEventListener("mousedown", colorEvent);
    }
}

createGrid(16);