
const arr=JSON.parse(localStorage.getItem("usersArr"))
const userIndex=localStorage.getItem("userIndex")
const player=arr[userIndex]
const logo = document.querySelector(".logo")
const music=document.querySelector(".music")
const menu=document.querySelector(".m")
logo.textContent = `Hello ${player.name}! welcome back`;
menu.addEventListener("click",()=>{
    music.play()
})
const imagePlace2 = document.getElementById("image-place2");
const winOverlay = imagePlace2.querySelector(".win");
const p1 = winOverlay.querySelector("p1");
const p2 = winOverlay.querySelector("p2");

p1.textContent = `כמות המשחקים ששיחקת: ${player.countGame}`;
p2.textContent = `השיא שלך: ${player.highScore}`;

imagePlace2.addEventListener("click", () => {
    window.location.href = "game.html";
});

