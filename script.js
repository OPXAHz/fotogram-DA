const dialogRef = document.getElementById("myDialog");
const dialogImage = document.getElementById("dialogImage");
const dialogText = document.getElementById("myDialogText");

const arrows = document.getElementById("arrows");
function openDialog(imageSrc) {
    dialogImage.src = imageSrc;
    dialogText.textContent = imageSrc.split("/").pop().split(".")[0];
    dialogRef.showModal();
}

function arrows() {
    
}

function closeDialog() {
    dialogRef.close();
    dialogImage.src = "";
}