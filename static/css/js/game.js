const player = document.getElementById("player");

const message = document.getElementById("message");

let position = window.innerWidth / 2;



player.style.left = position + "px";



document.addEventListener("keydown", function(event){


if(event.key === "ArrowLeft"){

position -= 30;

}


if(event.key === "ArrowRight"){

position += 30;

}



if(position < 30){

position = 30;

}



if(position > window.innerWidth - 30){

position = window.innerWidth - 30;

}



player.style.left = position + "px";


});



const star = document.getElementById("star");


star.onclick=function(){


message.innerHTML =
"✨ Hai trovato una stella del nostro universo ❤️";


star.style.display="none";


};
