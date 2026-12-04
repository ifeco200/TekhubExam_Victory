// ================= HAMBURGER MENU =================

// Select the hamburger button and navigation menu
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

// Check that both elements exist before adding events
if (hamburger && navMenu) {

    // Open or close the navigation when clicked
    hamburger.addEventListener("click", function () {

        // Add or remove the active class
        navMenu.classList.toggle("active");

        // Check whether the navigation is open
        const isOpen = navMenu.classList.contains("active");

        // Change the hamburger character
        hamburger.innerHTML = isOpen ? "&#10006;" : "&#9776;";

        // Update accessibility attributes
        hamburger.setAttribute("aria-expanded", isOpen);

        hamburger.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });



    // Close menu after clicking a navigation link
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");

            hamburger.innerHTML = "&#9776;";

            hamburger.setAttribute("aria-expanded", "false");

            hamburger.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    // Close menu when the Escape key is pressed
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navMenu.classList.remove("active");

            hamburger.innerHTML = "&#9776;";

            hamburger.setAttribute("aria-expanded", "false");

            hamburger.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });

}


