var rows = 2;
var columns = 3;

var currTile = null;
var turns = 0;

var correctOrder = [
    "1.jpg", "2.jpg", "3.jpg",
    "4.jpg", "5.jpg", "6.jpg"
];

window.onload = function () {

    const board = document.getElementById("board");

    let imgOrder = ["4", "2", "6", "1", "5", "3"];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {

            let tile = document.createElement("img");

            tile.id = r + "-" + c;

            tile.src = "puzzle-images/" + imgOrder.shift() + ".jpg";

            tile.addEventListener("click", selectTile);

            board.appendChild(tile);
        }
    }
};

function selectTile() {

    if (!currTile) {
        currTile = this;
        currTile.style.outline = "3px solid #ff69b4";
        return;
    }

    moveTile(this);

    currTile.style.outline = "none";
    currTile = null;

    checkWin();
}

function moveTile(targetTile) {

    if (currTile === targetTile) return;

    let [r1, c1] = currTile.id.split("-").map(Number);
    let [r2, c2] = targetTile.id.split("-").map(Number);

    let isAdjacent =
        (r1 === r2 && Math.abs(c1 - c2) === 1) ||
        (c1 === c2 && Math.abs(r1 - r2) === 1);

    if (!isAdjacent) return;

    let temp = currTile.src;
    currTile.src = targetTile.src;
    targetTile.src = temp;

    turns++;
    document.getElementById("turns").innerText = turns;
}

function checkWin() {

    let tiles = document.querySelectorAll("#board img");

    for (let i = 0; i < tiles.length; i++) {

        let imgName = tiles[i].src.split("/").pop();

        if (imgName !== correctOrder[i]) {
            return;
        }
    }

    setTimeout(() => {
        window.location.href = "vitoria.html";
    }, 500);
}
