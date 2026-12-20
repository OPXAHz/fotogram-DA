const photoContainer = document.getElementById("photoContainer");
const dialogRef = document.getElementById("myDialog");
const dialogImage = document.getElementById("dialogImage");
const dialogText = document.getElementById("myDialogText");

//Images
const photos = [
    "./img/photos/1.jpg",
    "./img/photos/2.jpg",
    "./img/photos/3.jpg",
    "./img/photos/4.jpg",
    "./img/photos/5.jpg",
    "./img/photos/6.jpg",
    "./img/photos/7.png",
    "./img/photos/8.jpg",
    "./img/photos/9.jpg",
    "./img/photos/10.jpg",
    "./img/photos/11.jpg",
    "./img/photos/12.jpg"
];

let arrowIndex = 0;

function init() {
    render();
}

//Render images
function render() {
    for (let i = 0; i < photos.length; i++) {
        photoContainer.innerHTML += `
        <div class="photo">
            <img src="${photos[i]}" 
                 tabindex="0" role="button"
                 aria-label="Open photo ${i + 1}"
                 onclick="openDialog(this.getAttribute('src'))" 
                 onkeydown="if(event.key === 'Enter') { event.preventDefault(); this.click(); }"
                 alt="Photo ${i + 1} in the photo gallery">
        </div>
        `;
    }       
}

//Open  
function openDialog(imageSrc) {
    arrowIndex = photos.findIndex(photo => photo === imageSrc);

    dialogImage.src = photos[arrowIndex];
    dialogImage.alt = "Photo " + (arrowIndex + 1) + " in the photo gallery";
    dialogText.textContent = photos[arrowIndex].split("/").pop().split(".")[0];

    updateImageCount();

    dialogRef.showModal();
}

//Close
function closeDialog() {
    dialogRef.addEventListener("click", (event)=> {
        if (event.target === dialogRef) {
            dialogRef.close();
        }
    });
    dialogRef.close();
    dialogImage.src = "";
}

//Arrows
function arrows(direction) {
    arrowIndex = arrowIndex + direction;

    if (arrowIndex < 0) {
        arrowIndex = photos.length - 1;
    }

     if (arrowIndex >= photos.length) {
        arrowIndex = 0;
    }

    dialogImage.src = photos[arrowIndex];
    dialogImage.alt = "Photo " + (arrowIndex + 1) + " in the photo gallery";
    dialogText.textContent = photos[arrowIndex].split("/").pop().split(".")[0];

    updateImageCount();
}

function updateImageCount() {
    document.getElementById("imageCount").textContent = `${arrowIndex + 1}/${photos.length}`;
}