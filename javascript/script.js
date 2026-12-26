/* =====================================
   DISCOVER ETHIOPIA
   JAVASCRIPT
===================================== */


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.querySelector(".menu-toggle");

const navbar = document.querySelector(".navbar");


if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navbar.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.innerHTML = isOpen ? "&times;" : "&#9776;";

    });

}


// =====================================
// CLOSE MOBILE MENU AFTER CLICK
// =====================================

const navLinks = document.querySelectorAll(".navbar a");


navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        if (navbar && menuToggle) {

            navbar.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuToggle.innerHTML = "&#9776;";

        }

    });

});


// =====================================
// SCROLL ANIMATION
// =====================================

const cards = document.querySelectorAll(".card");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (
    "IntersectionObserver" in window &&
    !reducedMotion
) {

    document.documentElement.classList.add(
        "js-animations"
    );

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );


    cards.forEach((card) => {

        observer.observe(card);

    });

}


// =====================================
// ACTIVE NAVIGATION LINKS
// =====================================

const sections = document.querySelectorAll(
    "main section[id]"
);


function updateActiveNavigation() {

    let currentSection = "home";

    const scrollPosition = window.scrollY + 150;


    sections.forEach((section) => {

        if (scrollPosition >= section.offsetTop) {

            currentSection = section.id;

        }

    });


    // Map subsection IDs to their main navigation links.

    const sectionMap = {

        nature: "destinations",

        food: "traditional",

        clothing: "traditional",

        culture: "traditional"

    };


    const activeSection =
        sectionMap[currentSection]  currentSection;


    navLinks.forEach((link) => {

        const linkSection = link.getAttribute("href");

        link.classList.toggle(
            "active",
            linkSection === "#" + activeSection
        );

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);

window.addEventListener(
    "load",
    updateActiveNavigation
);


// =====================================
// CONTACT FORM
// =====================================

const contactForm = document.getElementById(
    "contact-form"
);

const formMessage = document.getElementById(
    "form-message"
);


if (contactForm && formMessage) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();


        const name = document.getElementById(
            "name"
        ).value.trim();

        const email = document.getElementById(
            "email"
        ).value.trim();

        const message = document.getElementById(
            "message"
        ).value.trim();


        if (!name  !email || !message) {
            formMessage.style.color = "#b42318";

            formMessage.textContent =
                "Please fill in all fields.";

            return;

        }


        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }


        formMessage.style.color = "#176b45";

        formMessage.textContent =
            "Thank you, " + name +
            "! Your message was validated. " +
            "This is a demo form and your message was not sent.";


        contactForm.reset();

    });

}


// =====================================
// AUTOMATIC COPYRIGHT YEAR
// =====================================

const yearElement = document.getElementById("year");


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}
