
const colors=['blue','darkmagenta','lightskyblue','red','darkorange','yellow']
const buttons=document.querySelectorAll(".c")
const choices=document.querySelector(".choices")
const tests=document.querySelector(".tests")
const start=document.querySelector(".start")
const testsArr=document.querySelector(".testArr")
const shows=document.querySelector(".shows")
const circles=document.querySelector(".circles")
const circles2=document.querySelector(".circles2")
const music = document.querySelector(".music")
const music2 = document.querySelector(".music2")
const music3 = document.querySelector(".music3")
const failue = document.querySelector(".failure")
let yourname=document.querySelector(".yourName")
let countWons=document.querySelector(".countWonsM")
let games=document.querySelector(".gamesM")
let score=document.querySelector(".scoreM")
const finish=document.querySelector(".finish")
const littleCircle=[]
let comp=[]
const arr=JSON.parse(localStorage.getItem("usersArr"))
const userIndex=localStorage.getItem("userIndex")
const player=arr[userIndex]
circles.innerHTML = ''
for(let j=0;j<40;j++){
        const circle=document.createElement("div")
        circle.className="circlesStyle"
        circles.append(circle);
}
circles2.innerHTML = ''
for(let j=0;j<40;j++){
        const circle=document.createElement("div")
        circle.className="circles2Style"
        littleCircle.push(circle)
        circles2.append(circle);

}
let count=0
const createCompElements = () => {
    comp = []
    for (let i = 0; i < 4; i++) {
        const compElement = document.createElement("div")
        compElement.className="testsArr"
        comp.push(compElement)
    }
    
};

let user=[]
const rand=()=>{
    const current=[]
    for(let i=0;i<4;i++){
        
        current.push(colors[Math.floor(Math.random()*colors.length)]);
    }
    return current
}
let counter=0
let checkCount = 0
const checks = () => {
    if(checkCount<10){
        checkCount++
    for(let i=0;i<4;i++){
    if (user[i] === current[i]) 
      comp[i].style.backgroundColor = "crimson"
    else if (current.includes(user[i])) 
      comp[i].style.backgroundColor = "black"
    else
      comp[i].style.backgroundColor = "gray"

   
}   for(let i=0;i<4;i++){
    littleCircle[counter+i].style.backgroundColor=comp[i].style.backgroundColor
}
    let y=true
    for(let i=0;i<4;i++){
        if(comp[i].style.backgroundColor!=="crimson"){
            y=false
            break
        }
    }
    if(y){
        if(checkCount<player.highScore ||player.highScore===0)
        {player.highScore=checkCount}
        document.querySelector(".win").style.display="block"
        document.querySelector(".music4").play()
        music.pause()
        player.wons++
        console.log(player.wons)
        setTimeout(display,5000)
        
        }
    else if(checkCount===10)
    {
    failue.play()
    music.pause()
    document.querySelector(".failureMessage").style.display="block"
    setTimeout(display,5000)}
    }
    user = []
    counter+=4
    clickCount = 0 
}

        
let clickCount = 0; 

buttons.forEach(button => {
  button.addEventListener("click", (event) => {
    
    if (clickCount < 4) { 
      user.push(button.classList[0]);
      const first = circles.querySelector(".circlesStyle:not([style])");
      if (first) {
        first.style.backgroundColor = button.classList[0];
      }
      music2.play()
      clickCount++
    if(clickCount===4){
        console.log(clickCount)
        createCompElements()
        checks()
        music3.play()
    }
      }  
  });
});

let current=[]
start.addEventListener("click",()=>{
    current=rand()
    music.play()
    start.style.display="none"
    console.log(current)
    player.countGame++
})

const el = document.querySelector('.text');
const text = el.textContent;
el.innerHTML = '';
for (let i = 0; i < text.length; i++) {
  const span = document.createElement('span');
  span.textContent = text[i];
  span.className = 'letter';
  span.style.animationDelay = `${i * 0.2}s`; 
  el.appendChild(span);
}
function display(){
    arr[userIndex]=player
        localStorage.setItem("usersArr",JSON.stringify(arr))
        yourname.textContent=player.name
        countWons.textContent=player.wons
        games.textContent=player.countGame
        score.textContent=player.highScore
        finish.style.display="flex"
}