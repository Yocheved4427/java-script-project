const submit=document.querySelector(".submit")
const name2=document.querySelector(".name")
const password=document.querySelector(".password")
const message=document.querySelector(".message2")
let countTrys=0
let arr=[]
const check=()=>{
    if(localStorage.getItem("usersArr"))
    {
        const login=localStorage.getItem("usersArr")
        console.log(login)
        arr=JSON.parse(login)
        console.log(arr)
    }

const object={
    name:name2.value,
    password:password.value
}
const userCheck = arr.find(user => user.name === name2.value && user.password === password.value)
if(!userCheck){
    if(countTrys<4){
    if(countTrys===3)
        message.textContent="יותר מדי נסיונות שגויים, נסה שוב מאוחר יותר"
      
    else
        message.textContent="שם המשתמש או הסיסמה שגויים, נסה שוב"
    countTrys++
    return
    } 
}
const userCheck2 = arr.find(user => user.name === name2.value)
localStorage.setItem("usersArr",JSON.stringify(arr))
const userIndex = arr.findIndex(user => user.name === name2.value);
localStorage.setItem("userIndex", userIndex)
if(countTrys>3)
    window.location.href = "../html/newRegister.html";
else
    window.location.href = "../html/home.html";

}
submit.addEventListener("click",()=>{
    check()
})