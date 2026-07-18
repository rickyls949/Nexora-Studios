// =========================
// NEXORA STUDIOS
// SCRIPT
// =========================

const navbar = document.querySelector("header");

const navLinks = document.querySelectorAll(".navbar ul li a");

const sections = document.querySelectorAll("section");

const cards = document.querySelectorAll(".card");

const projects = document.querySelectorAll(".project");

const whyCards = document.querySelectorAll(".whyGrid div");


// =========================
// Sticky Navbar
// =========================

window.addEventListener("scroll",()=>{

if(window.scrollY>60){

navbar.style.background="rgba(7,7,13,.96)";

navbar.style.boxShadow="0 10px 30px rgba(0,0,0,.35)";

}else{

navbar.style.background="rgba(7,7,13,.85)";

navbar.style.boxShadow="none";

}

});


// =========================
// Active Navigation
// =========================

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-180;

const height=section.clientHeight;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


// =========================
// Scroll Animation
// =========================

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{

threshold:.15

});

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(60px)";

observer.observe(card);

});

projects.forEach(project=>{

project.style.opacity="0";

project.style.transform="translateY(60px)";

observer.observe(project);

});

whyCards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(60px)";

observer.observe(card);

});
// =========================
// Contact Form
// =========================

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

const button=form.querySelector("button");

button.innerHTML="Message Sent ✓";

button.style.background="#22c55e";

setTimeout(()=>{

button.innerHTML="Send Message";

button.style.background="";

form.reset();

},2500);

});

}


// =========================
// Smooth Scrolling
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


// =========================
// Mouse Glow Effect
// =========================

const glow=document.createElement("div");

glow.className="cursorGlow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});


// =========================
// Hero Image Tilt
// =========================

const heroImage=document.querySelector(".heroImage img");

if(heroImage){

document.addEventListener("mousemove",(e)=>{

const x=(window.innerWidth/2-e.clientX)/45;

const y=(window.innerHeight/2-e.clientY)/45;

heroImage.style.transform=

`rotateY(${x}deg) rotateX(${-y}deg)`;

});

document.addEventListener("mouseleave",()=>{

heroImage.style.transform="rotateY(0deg) rotateX(0deg)";

});

}


// =========================
// Page Loaded Animation
// =========================

window.addEventListener("load",()=>{

document.body.style.opacity="1";

});


// =========================
// Console Branding
// =========================

console.log("%cNEXORA STUDIOS","color:#8b5cf6;font-size:26px;font-weight:bold;");

console.log("%cModern Websites That Grow Your Business","color:white;font-size:14px;");