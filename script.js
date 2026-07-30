function filterSelection(category){

let images=document.getElementsByClassName("image");

for(let i=0;i<images.length;i++){

if(category=="all"){

images[i].style.display="block";

}

else{

if(images[i].classList.contains(category)){

images[i].style.display="block";

}

else{

images[i].style.display="none";

}

}

}

}

function openLightbox(src){

document.getElementById("lightbox").style.display="flex";

document.getElementById("lightbox-img").src=src;

}

function closeLightbox(){

document.getElementById("lightbox").style.display="none";

}