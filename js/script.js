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


let button = document.getElementById("btn");

button.addEventListener("click",()=>{
    headding.innerHTML="<i>Java Script is a High Label Programing Language</i>"
    headding.style.background ="blue"

})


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






// conditional     


// // 2 
// const age = 23;
// if(age>=18){
//     console.log("voter can eligiable");
// }else{
//     console.log("voter is not eligiable")
// }

// const Number = 30;
// if(Number%2){
//     console.log("this number is a odd");
// }
// else{
//     console.log("this number even number")
// }

// let a = 20 ;
// let b = 290;
// if(a<b && b>a){
//     console.log("b number is big number")
// }else{
//     console.log("a number is big number")
// }


// var e = 20;
// var d = 30;
// var c =  40
// if(e>c && e>d){
//     console.log("e is a big number")
// }else if(c>e && c>d){
//     console.log("c is a big number")

// }else{
//     console.log("d is a big number")
// }

// let ageOf = 39;
// console.log((ageOf>=18)?"this man is a minor":"this man is a adult")


// // let year = 2026;
// // if(year %4===0 ){
// //     console.log("2026 is a leap year")
// // }else{
// //     console.loig("2026 is not leap year")
// // }

//  let score  = 55;
//  if(score>=80 && score>=100){
//     console.log("A +")
//  }else if(score>=79 && score>=60){
//     console.log("b")
//  }else if(score>=59 && score>=50){
//     console.log("c")
//  }else if(score>=49 && score>=33){
//     console.log("d")
//  }else{
//     console.log("fail")
//  }





//  for(let i=1;i<=10;i++){
//     console.log(i)
//  }


//  for(let i = 2;i<=20;i+=2){
//     console.log("even number ",i)
//  }

//  let i = 1;
//  while( i<19){
//     i+=2;
//     console.log(i)
//  }

//  for(let i = 10; i>=1;i--){
//     console.log(i)
//  }
//  sum = 0;
//  for(let i = 1;i<=100;i++){
//     sum+=i;
    
// //  }console.log(sum)