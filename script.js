// const sections = document.querySelectorAll("section");
// const navLinks = document.querySelectorAll(".nav-links a");

// const observer = new IntersectionObserver((entries) => {
//     entries.forEach((entry) => {
//         if (entry.isIntersecting) {

//             navLinks.forEach((link) => {
//                 link.classList.remove("active");
//             });

//             const currentLink = document.querySelector(
//                 `.nav-links a[href="#${entry.target.id}"]`
//             );

//             if (currentLink) {
//                 currentLink.classList.add("active");
//             }
//         }
//     });
// }, {
//     threshold: 0.5
// });

// sections.forEach((section) => {
//     observer.observe(section);
// });

const sections = document.querySelectorAll("section");
const navLink = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if (entry.isIntersecting){
            navLink.forEach((link)=>{
                link.classList.remove("active")
            });

            const currentLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);

            if (currentLink) {
                currentLink.classList.add("active");
            }
        }
    });
}, {
    threshold: 0.5
});

sections.forEach((sections)=>{
    observer.observe(sections);
});

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navIcon = navToggle.querySelector("i");

// Open and close navbar
navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    // Change icon
    if (navLinks.classList.contains("show")) {
        navIcon.classList.replace("fa-bars", "fa-xmark");
    } else {
        navIcon.classList.replace("fa-xmark", "fa-bars");
    }
});

// Close menu after clicking a link
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        navIcon.classList.replace("fa-xmark", "fa-bars");
    });
});