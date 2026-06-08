
window.addEventListener("load", () => {
    const loader =
    document.getElementById("loader");
    if(loader){
        setTimeout(() => {
            loader.style.opacity = "0";
            setTimeout(() => {
                loader.style.display = "none";
            }, 500);
        }, 800);
    }
});
const themeBtn =
document.getElementById("themeBtn");
if(themeBtn){
    themeBtn.addEventListener("click", () => {

    document.body.classList.toggle(
        "light-mode"
    );

    themeBtn.innerHTML =
    document.body.classList.contains(
        "light-mode"
    )
    ?  '<i class="fa-solid fa-moon"></i>'
    :  '<i class="fa-solid fa-sun"></i>';
    const nav =
    document.querySelector(
        ".navbar-collapse"
    );

    if(nav &&
       nav.classList.contains("show")){

        new bootstrap
        .Collapse(nav)
        .hide();

    }

});
}
const counters =
document.querySelectorAll(".counter");
const runCounter = (counter) => {
    const target =
    +counter.dataset.target;
    let count = 0;
    const increment =
    target / 100;
    const update = () => {
        count += increment;
        if(count < target){
            counter.innerText =
            Math.ceil(count);
            requestAnimationFrame(update);
        }else{
            counter.innerText =
            target;
        }
    };
    update();
};

const counterObserver =
new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            runCounter(entry.target);
            counterObserver.unobserve(
                entry.target
            );
        }
    });
});

counters.forEach(counter=>{
    counterObserver.observe(counter);
});

const topBtn =
document.getElementById("topBtn");
window.addEventListener("scroll",()=>{
    if(topBtn){
        topBtn.style.display =
        window.scrollY > 300
        ? "flex"
        : "none";
    }
});

if(topBtn){
    topBtn.addEventListener("click",()=>{
        window.scrollTo({
            top:0,
            behavior:"smooth"
        });
    });
}

const carBox =
document.querySelector(".car-box");
const heroCar =
document.querySelector(".car-box img");
if(
    carBox &&
    heroCar &&
    window.innerWidth > 768
){

    carBox.addEventListener(
        "mousemove",
        (e)=>{

            const rect =
            carBox.getBoundingClientRect();

            const x =
            (e.clientX -
            rect.left -
            rect.width / 2) / 25;

            const y =
            (e.clientY -
            rect.top -
            rect.height / 2) / 25;
            heroCar.style.transform =
            `
            rotateY(${x}deg)
            rotateX(${-y}deg)
            translateZ(40px)
            scale(1.05)
            `;

        }
    );

    carBox.addEventListener(
        "mouseleave",
        ()=>{

            heroCar.style.transform =

            `
            rotateY(0deg)
            rotateX(0deg)
            translateZ(0)
            scale(1)
            `;

        }
    );

}


const bookingForm =
document.querySelector(
".booking-form"
);

if(bookingForm){

    bookingForm.addEventListener(
        "submit",
        (e)=>{

            e.preventDefault();

            alert(
            "🚗 Test Drive Booked Successfully!"
            );

            bookingForm.reset();

        }
    );

}
const sliderTrack =
document.querySelector(
".slide-track"
);

if(sliderTrack){

    sliderTrack.addEventListener(
        "mouseenter",
        ()=>{

            sliderTrack.style
            .animationPlayState =
            "paused";

        }
    );

    sliderTrack.addEventListener(
        "mouseleave",
        ()=>{

            sliderTrack.style
            .animationPlayState =
            "running";

        }
    );

}
const navbar =
document.querySelector(".navbar");
window.addEventListener(
    "scroll",
    ()=>{

        if(navbar){

            navbar.classList.toggle(
                "navbar-scrolled",
                window.scrollY > 50
            );

        }

    }
);
const ring =
document.querySelector(".ring1");

if(ring){

    document.addEventListener(
        "mousemove",
        (e)=>{

            const x =
            e.clientX / 100;

            const y =
            e.clientY / 100;

            ring.style.transform =

            `
            translate(${x}px,${y}px)
            `;

        }
    );

}
const reveals =
document.querySelectorAll(

".spec-card,.feature-card,.booking,.stats,.car-slider-section"

);

const revealObserver =
new IntersectionObserver(
(entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add(
                "reveal-show"
            );
        }
    });
},
{
    threshold:0.15
}
);
reveals.forEach(el=>{
    revealObserver.observe(el);
});

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-link");
window.addEventListener("scroll",()=>{
    let current = "";
    sections.forEach(section=>{
        const sectionTop =
        section.offsetTop - 150;
        if(window.scrollY >= sectionTop){
            current =
            section.getAttribute("id");
        }
    });
    navLinks.forEach(link=>{
        link.classList.remove("active");
        if(
            link.getAttribute("href")
            .includes(current)
        ){
            link.classList.add("active");
        }
    });
});
document.querySelectorAll(".nav-link").forEach(link=>{

    link.addEventListener("click",()=>{

        const nav =
        document.querySelector(".navbar-collapse");

        if(nav.classList.contains("show")){

            new bootstrap.Collapse(nav).hide();

        }

    });

});
if(window.innerWidth > 768){
    const glow =
    document.createElement("div");

    glow.classList.add(
        "cursor-glow"
    );

    document.body.appendChild(glow);

    document.addEventListener(
        "mousemove",
        (e)=>{
            glow.animate({
                left:e.pageX+"px",
                top:e.pageY+"px"
            },{
                duration:300,
                fill:"forwards"
            });
        }
    );
}
localStorage.setItem(
    "theme",
    document.body.classList.contains("light-mode")
);
