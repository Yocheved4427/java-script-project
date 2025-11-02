const submit = document.querySelector(".submit");
const name2 = document.querySelector(".name");
const password = document.querySelector(".password");
const passwordVer = document.querySelector(".passwordVer");
const message = document.querySelector(".message2");
let arr = [];

const add = () => {
    if (localStorage.getItem("usersArr")) {
        const login = localStorage.getItem("usersArr");
        console.log(login);
        arr = JSON.parse(login);
        console.log(arr);
    }

    const object = {
        name: name2.value,
        password: password.value,
        wons: 0,
        highScore: 0,
        countGame: 0
    };

    if (!checkPassword(password.value)) {
        message.textContent = "על הסיסמה להיות מורכבת לפחות מ-8 תווים ולהכיל אות גדולה, אות קטנה וספרה";
        return
    }

    if (password.value !== passwordVer.value) {
        message.textContent = "הסיסמאות שהזנת אינן זהות"
        return
    }
    console.log(passwordVer.value)
    console.log(password.value)
    const userCheck = arr.find(user => user.name === name2.value);
    if (userCheck) {
        message.textContent = "שם המשתמש כבר קיים, נסה שם אחר"
        return
    }

    arr.push(object);
    localStorage.setItem("usersArr", JSON.stringify(arr));
    const userIndex = arr.findIndex(user => user.name === name2.value);
    localStorage.setItem("userIndex", userIndex);


    window.location.href = "../html/home.html";
};

const checkPassword = (pass) => {
    let countCapitalLetters = 0;
    let countLowercaseLetters = 0;
    let countNumbers = 0;

    if (pass.length < 8) return false;

    for (let i = 0; i < pass.length; i++) {
        if (pass.charAt(i) >= 'A' && pass.charAt(i) <= 'Z') countCapitalLetters++;
        if (pass.charAt(i) >= 'a' && pass.charAt(i) <= 'z') countLowercaseLetters++;
        if (pass.charAt(i) >= '0' && pass.charAt(i) <= '9') countNumbers++;
    }

    return countCapitalLetters >= 1 && countLowercaseLetters >= 1 && countNumbers >= 1;
};

submit.addEventListener("click", () => {
    add();
});
