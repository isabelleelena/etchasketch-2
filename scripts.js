let drawingPad = document.querySelector(".drawing-pad");

let button = document.querySelector("button");

let deleteSection = document.querySelector(".delete");

button.addEventListener("click", () => {
    let newGrid = document.createElement('div');
    newGrid.classList.add("grid");
    drawingPad.appendChild(newGrid);

    let userInput = Number(prompt("Please enter a square number less than 100:"));

    function promptResponse() {

    generateDrawingSquares(userInput, newGrid);
        
        let deleteButton = document.createElement("button");
        deleteButton.classList.add("delete-button");
        deleteButton.textContent = "Start again";
        deleteSection.append(deleteButton);

        deleteButton.addEventListener("click", () => {
            userInput = 0;
            newGrid.remove();
            deleteButton.remove();
        });

    }

    if (userInput <= 100) {

        promptResponse();

        }

    else {

        userInput = Number(prompt("ERROR: Please reenter your number, ensuring it is a square number less than 100:"));
        promptResponse();
        
    };
});

// function that creates the size of drawing pad required based on input from user

function generateDrawingSquares(size, placement) {

    let squareRoot = Math.sqrt(size);
    let width = squareRoot * 26;

    placement.style.width = `${width}px`;

    let i;

    for (i = 1; i <= size; i++) {
        let square = document.createElement("div");
        square.classList.add("square");
        placement.appendChild(square);

        square.addEventListener('mouseenter', () => {
            const styles = window.getComputedStyle(square);
            const bgColor = styles.getPropertyValue("background-color")

            if (bgColor === "rgb(255, 255, 255)") {
                square.style.backgroundColor = "rgb(255, 170, 0)";
            }
            else if (bgColor === "rgb(255, 170, 0)") {
                square.style.backgroundColor = "rgb(255, 255, 255)";
            }
        })
    }

}


