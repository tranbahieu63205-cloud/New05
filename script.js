/*======================================================
    NEW03 ULTIMATE
    Script.js
    Part 1
======================================================*/

"use strict";

/*======================================================
    ELEMENTS
======================================================*/

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const loader = $("#loader");
const navbar = $(".navbar");
const topBtn = $("#topBtn");
const typing = $(".typing");

/*======================================================
    WEBSITE LOADER
======================================================*/

window.addEventListener("load", () => {

    if (!loader) return;

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 1000);

});

/*======================================================
    TYPING EFFECT
======================================================*/

const typingTexts = [

    "Frontend Developer",

    "Website Designer",

    "JavaScript Developer",

    "Welcome To My Portfolio ❤️"

];

let typingIndex = 0;
let characterIndex = 0;
let deleting = false;

function typingAnimation() {

    if (!typing) return;

    const currentText = typingTexts[typingIndex];

    if (!deleting) {

        typing.textContent = currentText.substring(0, characterIndex++);

        if (characterIndex > currentText.length) {

            deleting = true;

            setTimeout(typingAnimation, 1800);

            return;

        }

    } else {

        typing.textContent = currentText.substring(0, characterIndex--);

        if (characterIndex < 0) {

            deleting = false;

            typingIndex++;

            if (typingIndex >= typingTexts.length) {

                typingIndex = 0;

            }

        }

    }

    setTimeout(

        typingAnimation,

        deleting ? 45 : 90

    );

}

typingAnimation();

/*======================================================
    NAVBAR EFFECT
======================================================*/

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 60) {

        navbar.style.background =

            "rgba(8,15,30,.95)";

        navbar.style.backdropFilter =

            "blur(18px)";

        navbar.style.boxShadow =

            "0 10px 30px rgba(0,212,255,.25)";

    } else {

        navbar.style.background =

            "rgba(255,255,255,.08)";

        navbar.style.boxShadow =

            "0 0 20px rgba(0,212,255,.18)";

    }

});

/*======================================================
    BACK TO TOP
======================================================*/

if (topBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topBtn.style.display = "flex";

        } else {

            topBtn.style.display = "none";

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*======================================================
    SCROLL PROGRESS BAR
======================================================*/

const progressBar = document.createElement("div");

progressBar.id = "progressBar";

progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "4px";
progressBar.style.width = "0";
progressBar.style.zIndex = "99999";
progressBar.style.background =
"linear-gradient(90deg,#00d4ff,#ff2fb9)";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const totalHeight =

        document.documentElement.scrollHeight -

        window.innerHeight;

    const progress =

        (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});

/*======================================================
    SMOOTH SCROLL MENU
======================================================*/

$$('a[href^="#"]').forEach(link => {

    link.addEventListener("click", e => {

        const target = document.querySelector(

            link.getAttribute("href")

        );

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

/*======================================================
    END OF PART 1
======================================================*/
/*======================================================
    PART 2
    SCROLL REVEAL
======================================================*/

const revealElements = $$(
".about-card,.info-box,.skill,.stat-card,.project-card,.gallery-item,.contact-card,.donate-box"
);

const revealObserver = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";
entry.target.style.transition="all .8s ease";

}

});

},

{

threshold:.15

}

);

revealElements.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(70px)";

revealObserver.observe(item);

});


/*======================================================
    HEART EFFECT
======================================================*/

document.addEventListener("click",(e)=>{

const heart=document.createElement("span");

heart.innerHTML="❤";

heart.style.position="fixed";

heart.style.left=e.clientX+"px";

heart.style.top=e.clientY+"px";

heart.style.fontSize="22px";

heart.style.color="#ff2fb9";

heart.style.pointerEvents="none";

heart.style.userSelect="none";

heart.style.zIndex="99999";

document.body.appendChild(heart);

let y=0;

let opacity=1;

const timer=setInterval(()=>{

y-=3;

opacity-=0.03;

heart.style.transform=

`translateY(${y}px) scale(${1+y/-180})`;

heart.style.opacity=opacity;

if(opacity<=0){

clearInterval(timer);

heart.remove();

}

},16);

});


/*======================================================
    LIVE CLOCK
======================================================*/

const liveClock=document.createElement("div");

liveClock.id="liveClock";

liveClock.style.position="fixed";

liveClock.style.left="20px";

liveClock.style.bottom="20px";

liveClock.style.padding="12px 18px";

liveClock.style.borderRadius="16px";

liveClock.style.background="rgba(255,255,255,.08)";

liveClock.style.backdropFilter="blur(18px)";

liveClock.style.color="#fff";

liveClock.style.fontSize="15px";

liveClock.style.zIndex="999";

document.body.appendChild(liveClock);

function updateClock(){

const now=new Date();

liveClock.innerHTML=

now.toLocaleDateString("vi-VN")+

"<br>"+

now.toLocaleTimeString("vi-VN");

}

updateClock();

setInterval(updateClock,1000);


/*======================================================
    DARK / LIGHT MODE
======================================================*/

const themeButton=document.createElement("button");

themeButton.id="themeButton";

themeButton.innerHTML="🌙";

themeButton.style.position="fixed";

themeButton.style.right="25px";

themeButton.style.bottom="95px";

themeButton.style.width="55px";

themeButton.style.height="55px";

themeButton.style.border="none";

themeButton.style.borderRadius="50%";

themeButton.style.cursor="pointer";

themeButton.style.fontSize="22px";

themeButton.style.color="#fff";

themeButton.style.background=

"linear-gradient(45deg,#00d4ff,#ff2fb9)";

themeButton.style.zIndex="999";

document.body.appendChild(themeButton);

const savedTheme=

localStorage.getItem("theme");

if(savedTheme==="light"){

document.body.classList.add("light");

themeButton.innerHTML="☀";

}

themeButton.onclick=()=>{

document.body.classList.toggle("light");

const light=

document.body.classList.contains("light");

themeButton.innerHTML=

light?"☀":"🌙";

localStorage.setItem(

"theme",

light?"light":"dark"

);

};


/*======================================================
    CURSOR GLOW
======================================================*/

const cursor=document.createElement("div");

cursor.style.position="fixed";

cursor.style.width="24px";

cursor.style.height="24px";

cursor.style.borderRadius="50%";

cursor.style.pointerEvents="none";

cursor.style.background=

"rgba(0,212,255,.35)";

cursor.style.boxShadow=

"0 0 25px #00d4ff";

cursor.style.zIndex="999999";

cursor.style.transition="transform .08s linear";

document.body.appendChild(cursor);

window.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX-12+"px";

cursor.style.top=e.clientY-12+"px";

});


/*======================================================
    RIPPLE BUTTON EFFECT
======================================================*/

$$(".buttons a,#copyBank,.contact-card").forEach(button=>{

button.addEventListener("click",(e)=>{

const ripple=document.createElement("span");

const size=Math.max(

button.clientWidth,

button.clientHeight

);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.position="absolute";

ripple.style.borderRadius="50%";

ripple.style.left=

e.offsetX-size/2+"px";

ripple.style.top=

e.offsetY-size/2+"px";

ripple.style.background=

"rgba(255,255,255,.4)";

ripple.style.transform="scale(0)";

ripple.style.animation=

"ripple .6s linear";

button.style.position="relative";

button.style.overflow="hidden";

button.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});


/*======================================================
    END PART 2
======================================================*/
/*======================================================
    PART 3
    MUSIC PLAYER
======================================================*/

const audio = $("#audio");

if(audio){

audio.volume = .5;

const musicBtn = document.createElement("button");

musicBtn.id = "musicBtn";

musicBtn.innerHTML = "🎵";

musicBtn.style.position = "fixed";
musicBtn.style.right = "25px";
musicBtn.style.bottom = "165px";
musicBtn.style.width = "55px";
musicBtn.style.height = "55px";
musicBtn.style.borderRadius = "50%";
musicBtn.style.border = "none";
musicBtn.style.cursor = "pointer";
musicBtn.style.background =
"linear-gradient(45deg,#ff2fb9,#00d4ff)";
musicBtn.style.color = "#fff";
musicBtn.style.fontSize = "22px";
musicBtn.style.zIndex = "999";

document.body.appendChild(musicBtn);

const volume = document.createElement("input");

volume.type = "range";
volume.min = 0;
volume.max = 1;
volume.step = .01;
volume.value = .5;

volume.style.position = "fixed";
volume.style.right = "90px";
volume.style.bottom = "180px";
volume.style.width = "120px";
volume.style.zIndex = "999";

document.body.appendChild(volume);

volume.addEventListener("input",()=>{

audio.volume = volume.value;

});

let playing = false;

musicBtn.onclick = ()=>{

if(playing){

audio.pause();

musicBtn.innerHTML = "🎵";

}else{

audio.play().catch(()=>{});

musicBtn.innerHTML = "⏸";

}

playing = !playing;

};

}


/*======================================================
    COPY BANK
======================================================*/

const copyButton = $("#copyBank");

if(copyButton){

copyButton.onclick = ()=>{

const bankNumber = "0123456789";

navigator.clipboard.writeText(bankNumber);

copyButton.innerHTML = "✅ Đã sao chép";

setTimeout(()=>{

copyButton.innerHTML =
'<i class="fa-solid fa-copy"></i> Sao chép STK';

},2000);

};

}


/*======================================================
    RANDOM BACKGROUND GLOW
======================================================*/

setInterval(()=>{

document.body.style.backgroundPosition =

Math.random()*100+"% "+Math.random()*100+"%";

},5000);


/*======================================================
    FLOATING STARS
======================================================*/

function createStar(){

const star = document.createElement("div");

star.style.position = "fixed";

star.style.width = "3px";

star.style.height = "3px";

star.style.borderRadius = "50%";

star.style.background = "#fff";

star.style.left =

Math.random()*window.innerWidth+"px";

star.style.top = "-10px";

star.style.opacity = Math.random();

star.style.pointerEvents = "none";

star.style.zIndex = "-1";

document.body.appendChild(star);

let y = -10;

const speed =

Math.random()*2+1;

const timer = setInterval(()=>{

y += speed;

star.style.top = y+"px";

if(y>window.innerHeight){

clearInterval(timer);

star.remove();

}

},16);

}

setInterval(createStar,350);


/*======================================================
    SAVE SCROLL POSITION
======================================================*/

window.addEventListener("beforeunload",()=>{

localStorage.setItem(

"scroll",

window.scrollY

);

});

window.addEventListener("load",()=>{

const pos =

localStorage.getItem("scroll");

if(pos){

window.scrollTo({

top:Number(pos)

});

}

});


/*======================================================
    CONSOLE MESSAGE
======================================================*/

console.clear();

console.log(

"%cNEW03 ULTIMATE",

"font-size:24px;color:#00d4ff;font-weight:bold;"

);

console.log(

"%cDeveloped with ❤️",

"font-size:16px;color:#ff2fb9;"

);


/*======================================================
    END OF SCRIPT
======================================================*/