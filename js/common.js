const counts = document.querySelectorAll(".counter")

// console.log(counts)


const arrays = Array.from(counts)
// console.log(arrays)

arrays.map((item)=>{
    console.log(item.dataset.number)

    let counts = 0;

    function greeting (){
        counts++
    console.log("my name is jisaun",counts)
    item.innerHTML= counts
    if(item.dataset.number == counts){
        console.log("stop")
        item.style.fontsize ="50px"
        clearInterval(stop)
    }
    }
const stop = setInterval(greeting, item.dataset.speed )
})


// game


const playerinput = document.querySelector(".boxinput")
const plyeroneinput = document.querySelector(".plyeroneinput")
const plyertowinput = document.querySelector(".plyertowinput")


const box = document.querySelector(".box")
const Playerone = document.querySelector(".Playerone")
const Playertowe = document.querySelector(".Playertowe")

const playeroneerr = document.querySelector(".playeroneerr")
const playertowerr = document.querySelector(".playertowerr")
const usererr = document.querySelector(".usererr")


const startbtn = document.querySelector(".startbtn")
const play = document.querySelector(".play")
const Guess = document.querySelector(".Guess")
const playagain = document.querySelector(".playagain")

const gameover = document.querySelector(".gameover")
const gameover1 = document.querySelector(".gameover1")
const youlost = document.querySelector(".youlost")

const name = document.querySelector(".name")
const chance = document.querySelector(".chance")


let chancenumber = 5;


startbtn.addEventListener("click",function(){
    console.log(playerinput.value)
    if (playerinput.value == ""){
        // console.log("no number")
        // playerinput.placeholder ="eror"
        usererr.innerHTML=("please give your name")

    } else {
            Playerone.style.display = "block";
            box.style.display = "none"
            name.innerHTML = playerinput.value
            name.style.color = "red"
        }
})
play.addEventListener("click", function(){
    if(plyeroneinput.value == ""){
        playeroneerr.innerHTML ="please give your number"
    } else {
        Playerone.style.display = "none";
        Playertowe.style.display = "block";
        chance.innerHTML= chancenumber
    }
})


Guess.addEventListener("click", function() {
    if (plyeroneinput.value === plyertowinput.value) {
        gameover.style.display ="block"
        Playertowe.style.display = "none";
    } else {
        // console.log("Player One wins!");
        chancenumber--
        chance.innerHTML=chancenumber
        // gameover1.style.display ="block"
        gameover.style.display = "none";

        if(chancenumber == 0){
            youlost.style.display="block"
            Playertowe.style.display = "none";
        }
    }
});
document.querySelectorAll(".playagain").forEach(function (btn) {
  btn.addEventListener("click", function () {
    // Reset input fields and chance
    chancenumber = 5;
    plyeroneinput.value = "";
    plyertowinput.value = "";
    play.value = "";
    chance.innerHTML = chancenumber;

    // Clear error messages
    usererr.innerHTML = "";
    playeroneerr.innerHTML = "";

    // Show home screen (name input)
    box.style.display = "block";

    // Hide all other sections

    Playerone.style.display = "none";
    Playertowe.style.display = "none";
    gameover.style.display = "none";
    youlost.style.display = "none";
  });
});


// todo


const addtodo = document.getElementById("addtodo")
const todoinput = document.getElementById("todoinput")
const eror = document.getElementById("eror")
const ul = document.getElementById("ul")
const close = document.getElementById("close")
const allClose = document.getElementById("all-close")



addtodo.addEventListener("click", function() {
    // console.log("hlw i am Jisaun")
    if(todoinput.value == ""){
        eror.innerHTML = ("are you emty")
    }else{
        eror.innerHTML = ""
        console.log(ul)
        const li = document.createElement("li")
        const chackbox = document.createElement("input")
        chackbox.setAttribute("type", "checkbox");
        console.log(li)
        li.innerHTML = todoinput.value;
        ul.appendChild(li)
         li.prepend(chackbox);
    }
})



close.addEventListener("click", function() {
    const listItems = ul.querySelectorAll("li")
    listItems.forEach(function(li) {
        const checkbox = li.querySelector("input[type='checkbox']")
        if (checkbox && checkbox.checked) {
            li.remove()
        }
    })
})


// all close
allClose.addEventListener("click", function () {
      ul.innerHTML = "";
    });











