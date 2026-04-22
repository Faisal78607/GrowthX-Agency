// mobile menu

const menuBtn=document.getElementById("menuBtn");
const navLinks=document.getElementById("navLinks");

menuBtn.addEventListener("click",()=>{
navLinks.classList.toggle("show");
});



// scroll reveal animation

function reveal(){

let reveals=document.querySelectorAll(".reveal");

for(let i=0;i<reveals.length;i++){

let windowHeight=window.innerHeight;

let revealTop=
reveals[i].getBoundingClientRect().top;

if(revealTop < windowHeight-100){

reveals[i].classList.add("active");

}

}

}

window.addEventListener("scroll",reveal);

reveal();



// animated counters

const counters=
document.querySelectorAll(".counter");

counters.forEach(counter=>{

let updateCount=()=>{

let target=+counter.dataset.target;

let count=+counter.innerText;

let speed=40;

let increment=target/speed;

if(count<target){

counter.innerText=
Math.ceil(count+increment);

setTimeout(updateCount,50);

}

else{

counter.innerText=
target+"+";

}

};

updateCount();

});



// contact form

document.getElementById("contactForm")
.addEventListener("submit",function(e){

e.preventDefault();

alert("Request Submitted");

});