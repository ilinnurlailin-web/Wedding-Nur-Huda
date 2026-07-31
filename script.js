/* ===================================
   LOADING SCREEN
=================================== */

window.addEventListener("load", function () {

    setTimeout(function () {

        document.getElementById("loading").style.display = "none";

    }, 1500);

});

/* ===================================
   ELEMENT
=================================== */

const cover = document.getElementById("cover");
const content = document.getElementById("content");
const music = document.getElementById("music");

/* ===================================
   BUKA UNDANGAN
=================================== */

function openInvitation(){

    cover.style.display = "none";

    content.style.display = "block";

    music.play().catch(function(){});

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

/* ===================================
   NAMA TAMU OTOMATIS
=================================== */

const params = new URLSearchParams(window.location.search);

const guest = params.get("to");

if(guest){

    document.getElementById("guest").textContent =
    decodeURIComponent(guest);

}

/* ===================================
   COUNTDOWN
=================================== */

const targetDate = new Date(
"2026-08-22T08:00:00+08:00"
).getTime();

const countdown = setInterval(function(){

    const now = new Date().getTime();

    const distance = targetDate - now;

    if(distance < 0){

        clearInterval(countdown);

        document.getElementById("days").textContent="00";
        document.getElementById("hours").textContent="00";
        document.getElementById("minutes").textContent="00";
        document.getElementById("seconds").textContent="00";

        return;

    }

    const days =
    Math.floor(distance/(1000*60*60*24));

    const hours =
    Math.floor((distance%(1000*60*60*24))/(1000*60*60));

    const minutes =
    Math.floor((distance%(1000*60*60))/(1000*60));

    const seconds =
    Math.floor((distance%(1000*60))/1000);

    document.getElementById("days").textContent =
    String(days).padStart(2,"0");

    document.getElementById("hours").textContent =
    String(hours).padStart(2,"0");

    document.getElementById("minutes").textContent =
    String(minutes).padStart(2,"0");

    document.getElementById("seconds").textContent =
    String(seconds).padStart(2,"0");

},1000);

/* ===================================
   RSVP
=================================== */

const form = document.getElementById("rsvpForm");

form.addEventListener("submit",function(e){

    e.preventDefault();

    alert("Terima kasih atas doa dan konfirmasi kehadirannya ❤️");

    form.reset();

});
/* ===================================
   ANIMASI SAAT SCROLL
=================================== */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:0.15
});

sections.forEach(section=>{

    section.style.opacity="0";
    section.style.transform="translateY(60px)";
    section.style.transition="1s ease";

    observer.observe(section);

});

/* ===================================
   LIGHTBOX GALLERY
=================================== */

const galleryImages = document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(img=>{

    img.addEventListener("click",()=>{

        const popup=document.createElement("div");

        popup.className="popup";

        popup.innerHTML=`

            <span class="close">&times;</span>

            <img src="${img.src}">

        `;

        document.body.appendChild(popup);

        popup.onclick=()=>{

            popup.remove();

        };

    });

});

/* ===================================
   BACK TO TOP
=================================== */

const topButton=document.createElement("button");

topButton.innerHTML="↑";

topButton.id="topButton";

document.body.appendChild(topButton);

topButton.style.cssText=`
position:fixed;
right:20px;
bottom:100px;
width:55px;
height:55px;
border:none;
border-radius:50%;
background:#d4af37;
color:#111;
font-size:22px;
cursor:pointer;
display:none;
z-index:9999;
box-shadow:0 10px 30px rgba(0,0,0,.3);
`;

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topButton.style.display="block";

    }else{

        topButton.style.display="none";

    }

});

topButton.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

/* ===================================
   KONTROL MUSIK
=================================== */

const musicButton=document.createElement("button");

musicButton.innerHTML="🎵";

document.body.appendChild(musicButton);

musicButton.style.cssText=`
position:fixed;
right:20px;
bottom:30px;
width:55px;
height:55px;
border:none;
border-radius:50%;
background:#d4af37;
font-size:22px;
cursor:pointer;
z-index:9999;
`;

musicButton.onclick=()=>{

    if(music.paused){

        music.play();

        musicButton.innerHTML="🎵";

    }else{

        music.pause();

        musicButton.innerHTML="🔇";

    }

};
/* ===================================
   EFEK BUNGA SAKURA
=================================== */

function createFlower(){

    const flower=document.createElement("div");

    flower.innerHTML="🌸";

    flower.style.position="fixed";
    flower.style.left=Math.random()*100+"vw";
    flower.style.top="-50px";
    flower.style.fontSize=(15+Math.random()*20)+"px";
    flower.style.pointerEvents="none";
    flower.style.zIndex="999";
    flower.style.opacity=Math.random();

    document.body.appendChild(flower);

    let topPos=-50;
    let leftPos=parseFloat(flower.style.left);

    const speed=1+Math.random()*2;
    const swing=Math.random()*2;

    const fall=setInterval(()=>{

        topPos+=speed;
        leftPos+=Math.sin(topPos/40)*swing;

        flower.style.top=topPos+"px";
        flower.style.left=leftPos+"px";

        if(topPos>window.innerHeight+50){

            clearInterval(fall);

            flower.remove();

        }

    },20);

}

setInterval(createFlower,700);

/* ===================================
   EFEK HATI
=================================== */

function createHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤";

    heart.style.position="fixed";
    heart.style.left=Math.random()*100+"vw";
    heart.style.top="-30px";
    heart.style.color="#d4af37";
    heart.style.fontSize=(18+Math.random()*15)+"px";
    heart.style.pointerEvents="none";
    heart.style.zIndex="998";

    document.body.appendChild(heart);

    let pos=-30;

    const fall=setInterval(()=>{

        pos+=3;

        heart.style.top=pos+"px";

        if(pos>window.innerHeight){

            clearInterval(fall);

            heart.remove();

        }

    },25);

}

setInterval(createHeart,1200);

/* ===================================
   MENU AKTIF
=================================== */

const navLinks=document.querySelectorAll(".bottom-nav a");

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.forEach(item=>{

            item.style.color="#ffffff";

        });

        link.style.color="#d4af37";

    });

});

/* ===================================
   EFEK TOMBOL
=================================== */

const buttons=document.querySelectorAll("button");

buttons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform="scale(1.05)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="scale(1)";

    });

});

/* ===================================
   JAM DINAMIS
=================================== */

console.log("Wedding Invitation Loaded");

/* ===================================
   SELESAI
=================================== */