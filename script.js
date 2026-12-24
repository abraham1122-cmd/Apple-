



const humburger = document.querySelector(".menu-toggle");
const navlinks = document.querySelector(".nav-links");


humburger.addEventListener("click", () =>{

    navlinks.classList.toggle("active")

    console.log("Element clicked")

})