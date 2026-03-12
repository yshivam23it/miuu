const text = "Miuu, I made this little page just for you. You are someone very special in my life ❤️";

let i = 0;

function typing(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typing,50);

}

}

typing();

/* surprise message */

function showMessage(){

document.getElementById("message").innerHTML =
"English: You make the world brighter just by being in it ✨ <br><br> Español: Miuu, haces el mundo más bonito solo con existir 💖";

}

/* hearts */

function createHearts(){

const heart = document.createElement("span");
heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

document.querySelector(".hearts").appendChild(heart);

setTimeout(()=>{heart.remove()},6000)

}

setInterval(createHearts,300);

/* rose petals */

function createRose(){

const rose=document.createElement("span");

rose.innerHTML="🌹";

rose.style.left=Math.random()*100+"vw";

document.querySelector(".roses").appendChild(rose);

setTimeout(()=>{rose.remove()},7000)

}

setInterval(createRose,800);
