// Navbar scroll effect

window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.backgroundColor = "#111";
        navbar.style.boxShadow = "0 4px 12px rgba(0,0,0,0.4)";
    } else {
        navbar.style.backgroundColor = "black";
        navbar.style.boxShadow = "2px 5px grey";
    }
});


// Smooth scroll for navbar links

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// Contact button click effect

const contactBtn = document.querySelector(".contact-button");

if (contactBtn) {
    contactBtn.addEventListener("click", function () {
        alert("Thank you! Your message has been sent successfully.");
    });
}


// About section contact buttons

const aboutButtons = document.querySelectorAll(".about-image-card-button");

aboutButtons.forEach(button => {
    button.addEventListener("click", function () {
        alert("Thanks for contacting our team!");
    });
});


// Image hover zoom effect

const projectImages = document.querySelectorAll(".image-collection img");

projectImages.forEach(image => {
    image.addEventListener("mouseenter", function () {
        image.style.transform = "scale(1.05)";
        image.style.transition = "0.4s";
    });

    image.addEventListener("mouseleave", function () {
        image.style.transform = "scale(1)";
    });
});