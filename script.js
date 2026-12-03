
// Mobile Navigation

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        const icon = menuToggle.querySelector("i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


// View All Projects
// View All Projects
// View All Projects

const viewAllBtn = document.getElementById("view-all-btn");
const projectCards = document.querySelectorAll(".project-card");

viewAllBtn.addEventListener("click", () => {

    const isExpanded = viewAllBtn.classList.contains("expanded");

    if (isExpanded) {

        // Hide extra projects
        projectCards.forEach((card, index) => {
            if (index >= 3) {
                card.classList.remove("show-project");
            }
        });

        viewAllBtn.classList.remove("expanded");

        viewAllBtn.innerHTML = `
            View All Projects
            <i class="fa-solid fa-arrow-right"></i>
        `;

        // Return to the button position
        requestAnimationFrame(() => {

            const header = document.querySelector(".header");
            const headerHeight = header.offsetHeight;

            const buttonPosition =
                viewAllBtn.getBoundingClientRect().top + window.scrollY;

            window.scrollTo({
                top: buttonPosition - headerHeight - 20,
                behavior: "smooth"
            });

        });

    } else {

        // Show extra projects
        projectCards.forEach((card, index) => {
            if (index >= 3) {
                card.classList.add("show-project");
            }
        });

        viewAllBtn.classList.add("expanded");

        viewAllBtn.innerHTML = `
            Show Less
            <i class="fa-solid fa-arrow-up"></i>
        `;

    }

});


// Active Navbar Link on Scroll

const sections = document.querySelectorAll("main section");
const navItems = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navItems.forEach(link => {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                `.nav-links a[href="#${entry.target.id}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

}, {
    threshold: 0,
    rootMargin: "-30% 0px -60% 0px"
});

sections.forEach(section => {
    observer.observe(section);
});




// Contact Form with EmailJS

emailjs.init({
    publicKey: "jl6P6Yk4X-FqhRILo"
});

const contactForm = document.getElementById("contact-form");
const submitButton = contactForm.querySelector(".contact-submit");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const originalText = submitButton.innerHTML;

    submitButton.disabled = true;
    submitButton.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

    try {
        await emailjs.sendForm(
            "service_59q527f",
            "template_bb0sk2c",
            contactForm
        );

        alert("Message sent successfully!");
        contactForm.reset();

    } catch (error) {
        console.error("EmailJS Error:", error);
        alert("Sorry! Message could not be sent. Please try again.");
    } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = originalText;
    }
});
