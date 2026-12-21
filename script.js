
let menuIcon = document.getElementById("menuIcon");
let navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", function() {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuIcon.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuIcon.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});
 

let links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuIcon.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});