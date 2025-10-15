const headerX = document.querySelector('.header-x');
const headline = document.querySelector('.headline');

headerX.addEventListener('click', () => {
    headline.style.display = "none";
})

const hamburger = document.querySelector('.hamburger');
const navbarLinks = document.querySelector('.navbar-links');
const bars = document.querySelectorAll('.bar');
let clicked = false;
let toggleInitialized = false;
function handleNavbarToggle(){
    if(toggleInitialized) return;
    
    hamburger.addEventListener('click', () => {
        if(clicked) {
            navbarLinks.style.transform = "translateX(2000px)";
            hamburger.style.position = "static";
            bars[0].style.transform = "rotate(0) translate(0, 0)";
            bars[1].style.opacity = "1";
            bars[2].style.transform = "rotate(0) translate(0, -0)";
        }
        else{
            navbarLinks.style.transform = "translateX(0vw)";
            hamburger.style.position = "fixed";
            hamburger.style.top = "0vh";
            hamburger.style.right = "30vw";
            bars[0].style.transform = "rotate(45deg) translate(4px, 7.25px)";
            bars[1].style.opacity = "0";
            bars[2].style.transform = "rotate(-45deg) translate(4px, -8px)";
        }
        clicked = !clicked;
    })
    toggleInitialized = true;
}

if(window.innerWidth < 1100){
    navbarLinks.style.transform = "translateX(2000px)";
    handleNavbarToggle();
}
else{
    navbarLinks.style.transform = "translateX(0px)";
    hamburger.style.position = "static";
}

window.addEventListener('resize', () => {
    if(window.innerWidth < 1100){
        navbarLinks.style.transform = "translateX(2000px)";
        handleNavbarToggle();
    }
    else{
        navbarLinks.style.transform = "translateX(0px)";
        hamburger.style.position = "static";
    }
})

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
        else{
            entry.target.classList.remove('show');
        }
    })
})

const hiddenElements = document.querySelectorAll('#hidden')
hiddenElements.forEach((el) => observer.observe(el));