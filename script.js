let menuIcon = document.querySelector(".menu-icon");
menuIcon.addEventListener("click", () => {
  document.querySelector(".menu").classList.toggle("active");
  document.querySelector("nav .cta").classList.toggle("active-btn");
  document.querySelector("nav").classList.toggle("nav-bg");
})

// 1. Grab all sections
const sections = document.querySelectorAll("section");

// 2. Create an observer (like a watcher 👀)
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { 
      // if section is visible in viewport
      entry.target.classList.add("show"); // add fade-in class
      observer.unobserve(entry.target);   // stop watching once it's shown
    }
  });
}, { threshold: 0.2 }); // trigger when 20% is visible

// 3. Tell observer to watch each section
sections.forEach(sec => observer.observe(sec));


const services = document.querySelectorAll(".service");
let boxObserv = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("boxAnim");
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.5});

services.forEach(service => boxObserv.observe(service));
