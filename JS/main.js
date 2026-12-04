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


// ================= CONTACT FORM =================

// Select the contact form
const contactForm = document.getElementById("contact-form");

// Select the feedback message
const formFeedback = document.getElementById("form-feedback");

// Check that the form exists
if (contactForm && formFeedback) {

    // Listen for form submission
    contactForm.addEventListener("submit", function (event) {

        // Prevent the page from refreshing
        event.preventDefault();

        // Get the user's name
        const userName = document.getElementById("contact-name").value.trim();

        // Display a success message
        formFeedback.textContent =
            `Thank you, ${userName}! Your message has been received.`;

        // Clear the form fields
        contactForm.reset();

    });

}

// =============================================
// SHOPPING CART FUNCTIONALITY
// =============================================

// Store all products in the cart
let cart = [];

// Select shopping cart elements
const shopButtons = document.querySelectorAll(".add-to-cart");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartList = document.getElementById("cart-items");

// Check that the required cart elements exist
if (cartCount && cartTotal && cartList) {

    // =========================================
    // ADD PRODUCTS TO CART
    // =========================================

    shopButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            // Get product details from HTML
            const id = button.dataset.id;
            const name = button.dataset.name;
            const price = Number(button.dataset.price);

            // Validate product information
            if (!id || !name || !Number.isFinite(price) || price < 0) {
                return;
            }

            // Check whether the product is already in the cart
            const existingProduct = cart.find(function(item) {
                return item.id === id;
            });

            if (existingProduct) {

                // Increase its quantity
                existingProduct.quantity++;

            } else {

                // Add a new product
                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    quantity: 1
                });

            }

            // Update the cart display
            updateCart();

        });

    });


    // =========================================
    // UPDATE CART
    // =========================================

    function updateCart() {

        // Clear previous cart display
        cartList.innerHTML = "";

        let totalQuantity = 0;
        let totalPrice = 0;

        // Display each product
        cart.forEach(function(item, index) {

            totalQuantity += item.quantity;
            totalPrice += item.price * item.quantity;

            const li = document.createElement("li");

            const productName = document.createElement("span");

            productName.textContent =
                item.name + " - €" +
                (item.price * item.quantity).toFixed(2);

            // Quantity display
            const quantity = document.createElement("span");
            quantity.textContent = " Qty: " + item.quantity;

            // Increase button
            const plusButton = document.createElement("button");
            plusButton.type = "button";
            plusButton.textContent = "+";

            plusButton.addEventListener("click", function() {
                item.quantity++;
                updateCart();
            });

            // Decrease button
            const minusButton = document.createElement("button");
            minusButton.type = "button";
            minusButton.textContent = "-";

            minusButton.addEventListener("click", function() {

                item.quantity--;

                if (item.quantity <= 0) {
                    cart.splice(index, 1);
                }

                updateCart();

            });

            // Remove button
            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function() {

                cart.splice(index, 1);
                updateCart();

            });

            // Add elements to product row
            li.appendChild(productName);
            li.appendChild(quantity);
            li.appendChild(plusButton);
            li.appendChild(minusButton);
            li.appendChild(removeButton);

            cartList.appendChild(li);

        });

        // Update cart count and total price
        cartCount.textContent = totalQuantity;
        cartTotal.textContent = totalPrice.toFixed(2);

    }


    // =========================================
    // CLEAR ENTIRE CART
    // =========================================

    const clearCartButton = document.getElementById("clear-cart");

    if (clearCartButton) {

        clearCartButton.addEventListener("click", function() {

            cart = [];
            updateCart();

        });

    }

}

// =============================================
// IMAGE SLIDER FUNCTIONALITY
// =============================================

// Select the slider elements
const slider = document.getElementById("image-slider");

if (slider) {

    // Select all images/slides
    const slides = slider.querySelectorAll(".slide");

    // Select Previous and Next buttons
    const prevButton = slider.querySelector("#prev-btn");
    const nextButton = slider.querySelector("#next-btn");

    // Select navigation dots
    const dots = slider.querySelectorAll(".slider-dot");

    // Keep track of the current image
    let currentSlide = 0;


    // =========================================
    // SHOW A PARTICULAR SLIDE
    // =========================================

    function showSlide(index) {

        // Stop if there are no slides
        if (slides.length === 0) {
            return;
        }

        // Move to the first slide after the last
        if (index >= slides.length) {
            currentSlide = 0;
        }

        // Move to the last slide before the first
        else if (index < 0) {
            currentSlide = slides.length - 1;
        }

        else {
            currentSlide = index;
        }

        // Display the selected slide
        slides.forEach(function(slide, i) {

            slide.classList.toggle(
                "active",
                i === currentSlide
            );

        });

        // Update the navigation dots
        dots.forEach(function(dot, i) {

            const isActive = i === currentSlide;

            dot.classList.toggle("active", isActive);

            if (isActive) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }

        });

    }


    // =========================================
    // NEXT IMAGE
    // =========================================

    if (nextButton) {

        nextButton.addEventListener("click", function() {

            showSlide(currentSlide + 1);

        });

    }


    // =========================================
    // PREVIOUS IMAGE
    // =========================================

    if (prevButton) {

        prevButton.addEventListener("click", function() {

            showSlide(currentSlide - 1);

        });

    }


    // =========================================
    // NAVIGATION DOTS
    // =========================================

    dots.forEach(function(dot) {

        dot.addEventListener("click", function() {

            // Get the slide number from the HTML
            const slideIndex = Number(dot.dataset.slide);

            // Check that the selected slide exists
            if (
                Number.isInteger(slideIndex) &&
                slideIndex >= 0 &&
                slideIndex < slides.length
            ) {

                showSlide(slideIndex);

            }

        });

    });


    // Display the first slide when the page loads
    showSlide(0);

}