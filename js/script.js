let headding = document.getElementById("heading");
// console.log(headding)
headding.innerText = "Hello JS"
headding.style.background = "red"
headding.style.fontSize = "56px"
headding.style.textAlign = "center"
headding.style.color = "white"



// let className =document.querySelectorAll(".para");
// console.log(className);


// className.forEach((i)=>{

// console.log(i)
// })

// for in use : object      for of use : array

// let className =document.getElementsByClassName("para");
// console.log(className);
// for(let i of className){
//     console.log(i);

// }


// let button = document.getElementById("btn");

// button.addEventListener("click",()=>{
//     headding.innerHTML="<i>Java Script is a High Label Programing Language</i>"
//     headding.style.background ="blue"

// })


let result = document.getElementById("result");
result.addEventListener("click", () => {
    let a = (Number(document.getElementById("inpurOne").value))
    let b = (Number(document.getElementById("inputTwho").value));

    console.log(a + b);

})

let subtraction = document.getElementById("sub");
subtraction.addEventListener("click", () => {
    let a = (Number(document.getElementById("inpurOne").value))
    let b = (Number(document.getElementById("inputTwho").value));
    console.log(a - b);
})
let multiplication = document.getElementById("multi");
multiplication.addEventListener("click", () => {
    let a = (Number(document.getElementById("inpurOne").value))
    let b = (Number(document.getElementById("inputTwho").value));
    console.log(a * b);
})
let division = document.getElementById("div");
division.addEventListener("click", () => {
    let a = (Number(document.getElementById("inpurOne").value))
    let b = (Number(document.getElementById("inputTwho").value));
    console.log(a / b);
})


// let resultbox = document.getElementsByClassName("box")











