const gridContainer = document.querySelector(".gameGrid-container");
let turn = "X";
document.getElementById("playerX-image").style.transform = "scale(1.5)"
document.getElementById("playerO-image").style.transform = "scale(1)"

const clickSound = new Audio("./sounds/clickSound.mp3");
const winSound = new Audio("./sounds/winSound.mp3");
const drawSound = new Audio("./sounds/drawSound.mp3");

const winnerCombo = [
    [0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]
]

function updateUI() {
    if (turn==="X"){
        document.getElementById("playerO-image").style.transform = "scale(1)"
        document.getElementById("playerX-image").style.transform = "scale(1.5)"
    }
    if (turn==="O"){
        document.getElementById("playerX-image").style.transform = "scale(1)"
        document.getElementById("playerO-image").style.transform = "scale(1.5)"
    }
}

gridContainer.addEventListener("click", (e)=> {
    if (!turn || (!e.target.classList.contains("grid"))){
        return;
    }

    if (turn=="X" && e.target.id!=="grid-container" && e.target.textContent===""){
        e.target.textContent = "X";
        turn = "O";
        updateUI();
        
        e.target.classList.add("animate");
        setTimeout(()=> {
            e.target.classList.remove("animate");
        }, 250)
        clickSound.play();
    }
    else if (turn=="O" && e.target.id!=="grid-container" && e.target.textContent===""){
        e.target.textContent = "O";
        turn = "X";
        updateUI();

        e.target.classList.add("animate");
        setTimeout(()=> {
            e.target.classList.remove("animate");
        }, 250)
        clickSound.play();
    }

    let winnerFound = false;
    for (let [idx1, idx2, idx3] of winnerCombo){
        let grid1 = document.getElementById(`${idx1}`);
        let grid2 = document.getElementById(`${idx2}`);
        let grid3 = document.getElementById(`${idx3}`);

        
        if (grid1.textContent!=="" && grid1.textContent===grid2.textContent && grid2.textContent===grid3.textContent){
            document.getElementById("winner").style.display = "flex";
            document.getElementById("winner").textContent = `WINNER IS PLAYER ${grid1.textContent}`;
            winnerFound = true;
            turn = null;
            winSound.play();
            document.getElementById("playerX-image").style.transform = "scale(1)"
            document.getElementById("playerO-image").style.transform = "scale(1)"
            break;
        }

    }
    
    if (!winnerFound){
        let isDraw = true;
        for (let i=0; i<9; i++){
            let grid = document.getElementById(`${i}`);
            if (grid.textContent===""){
                isDraw = false;
                break;
            }
        }

        if (isDraw){
            document.getElementById("winner").style.display = "flex";
            document.getElementById("winner").textContent = `IT IS A DRAW`;
            turn = null;
            drawSound.play();

            document.getElementById("playerX-image").style.transform = "scale(1)"
            document.getElementById("playerO-image").style.transform = "scale(1)"
        }
    }
    
})

const restartButton = document.getElementById("restart");
restartButton.addEventListener("click", ()=> {
    turn = "X";
    document.getElementById("playerX-image").style.transform = "scale(1.5)"
    document.getElementById("playerO-image").style.transform = "scale(1)"

    for (let i=0; i<9; i++){
        let grid = document.getElementById(`${i}`);
        grid.textContent = "";
    }

    document.getElementById("winner").style.display = "none";
    document.getElementById("winner").textContent = "";
})

