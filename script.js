const words = [
    "Virtual Assistant",
    "Administrative Support",
    "Data Entry Specialist",
    "Email Management",
    "Canva Designer",
    "BSIT Student"
];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;
const typing = document.getElementById("typing");
function typeEffect() {
    if (!typing) return;
    const current = words[wordIndex];
    if (!deleting) {
        typing.textContent = current.substring(0, charIndex++);
    } else {
        typing.textContent = current.substring(0, charIndex--);
    }
    let speed = deleting ? 50 : 100;
    if (!deleting && charIndex === current.length + 1) {
        deleting = true;
        speed = 1800;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex++;
        if (wordIndex >= words.length) {
            wordIndex = 0;
        }
        speed = 300;
    }
    setTimeout(typeEffect, speed);
}
typeEffect();
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
        header.style.background = "rgba(7,11,22,.9)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";
    } else {
        header.style.background = "rgba(7,11,22,.65)";
        header.style.boxShadow = "none";
    }
});
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");
window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const top = section.offsetTop - 140;
        if (pageYOffset >= top) {
            current = section.getAttribute("id");
        }
    });
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});
const revealElements = document.querySelectorAll(
".about-card,.skill-card,.project-card,.section-title,.contact form,.socials"
);
const reveal = () => {
    const trigger = window.innerHeight * 0.85;
    revealElements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < trigger) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
};
revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(60px)";
    el.style.transition = ".8s ease";
});
window.addEventListener("scroll", reveal);
reveal();
const buttons = document.querySelectorAll("a,button");
buttons.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
        btn.style.transition = ".3s";
    });
});
const card = document.querySelector(".profile-card");
if(card){
card.addEventListener("mousemove",(e)=>{
const rect = card.getBoundingClientRect();
const x = e.clientX - rect.left;
const y = e.clientY - rect.top;
const rotateY = ((x / rect.width) - 0.5) * 12;
const rotateX = ((y / rect.height) - 0.5) * -12;
card.style.transform =
`perspective(900px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)`;
});
card.addEventListener("mouseleave",()=>{
card.style.transform =
"perspective(900px) rotateX(0) rotateY(0)";
});
}
window.addEventListener("load",()=>{
const hero = document.querySelector(".hero");
hero.style.opacity = "0";
hero.style.transform = "translateY(50px)";
hero.style.transition = "1s";
setTimeout(()=>{
hero.style.opacity="1";
hero.style.transform="translateY(0)";
},200);
});
const year = document.querySelector("#year");
if(year){
year.textContent = new Date().getFullYear();
}
const cursor = document.querySelector(".cursor");
const trail = document.querySelector(".cursor-trail");
let mouseX = 0;
let mouseY = 0;
let trailX = 0;
let trailY = 0;
document.addEventListener("mousemove",(e)=>{
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";
});
function animate(){
    trailX += (mouseX - trailX) * 0.15;
    trailY += (mouseY - trailY) * 0.15;
    trail.style.left = trailX + "px";
    trail.style.top = trailY + "px";
    requestAnimationFrame(animate);
}
animate();
document.querySelectorAll("a,button").forEach(el=>{
    el.addEventListener("mouseenter",()=>{
        cursor.style.width="28px";
        cursor.style.height="28px";
    });
    el.addEventListener("mouseleave",()=>{
        cursor.style.width="18px";
        cursor.style.height="18px";
    });
});