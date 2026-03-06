
// console.log(date);

setInterval(() => {

    let date = new Date();
   
let hour = document.getElementById("hours")
let minute = document.getElementById("minutes")
let second = document.getElementById("secondes")

hour.textContent= date.getHours();
minute.textContent= date.getMinutes();
second.textContent= date.getSeconds();
 
}, 1000);