let images=
document.querySelectorAll(".gallery img");

let lightbox=
document.querySelector(".lightbox");

let preview=
document.getElementById("preview");

let current=0;

images.forEach((img,index)=>{

img.addEventListener("click",()=>{

lightbox.style.display="flex";

preview.src=img.src;

current=index;

});

});

function next(){

current=(current+1)%images.length;

preview.src=images[current].src;

}

function prev(){

current=(current-1+images.length)

%images.length;

preview.src=images[current].src;

}

lightbox.onclick=()=>{

lightbox.style.display="none";

}