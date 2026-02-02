let hoursElem = document.querySelector(".hour");
let minutesElem = document.querySelector(".minute");
let secondsElem = document.querySelector(".second");
let containerElam = document.querySelector(".container")
console.log(containerElam);




//ტერნერი ოპერატორი
// if(10 > 5){
// console.log("test");

// }else{
//     console.log("gigi");
    
// }
// 10 > 5 ? console.log("test") : console.log("gigi");
//ყოველ ერთ წამში გაეშვება ეს კოდი  
let myInterval = setInterval(() => {
    let date = new Date();

    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    
    hoursElem.textContent = hours < 10 ? `0${hours}` : hours;
    minutesElem.textContent = minutes < 10 ? `0${minutes}` : minutes;
    secondsElem.textContent = seconds < 10 ? `0${seconds}` : seconds;
    
  
}, 1000);
   
//ინტერვალის გათიშვა, ვქმნით
// clearInterval(myInterval)

 // 5 წამის შემდეგ გაეშვება ეს კოდი clearinterval ის ჩასმით 5 წამში დაპაუზდება
setTimeout(() => {
    containerElam.classList.add("redAnimation")
    clearInterval(myInterval)
}, 5000)