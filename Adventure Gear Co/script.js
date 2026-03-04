// Client-side validation for contact form
document.getElementById("contactForm").addEventListener("submit", function (e) {

    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const query = document.getElementById("query").value;
    const message = document.getElementById("message").value.trim();
    const feedback = document.getElementById("formFeedback");

    // Clear previous messages
    feedback.innerHTML = "";

    // Email format validation pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Required field validation
    if (!name || !email || !phone || !query || !message) {
        showError("All fields are required.");
        return;
    }

    // Email format validation
    if (!emailPattern.test(email)) {
        showError("Please enter a valid email address.");
        return;
    }

    // Minimum message length validation
    if (message.length < 10) {
        showError("Message must be at least 10 characters long.");
        return;
    }

    // Success message
    feedback.innerHTML =
        '<div class="alert alert-success">Your query has been submitted successfully.</div>';

    // Reset form
    document.getElementById("contactForm").reset();


    // Error message function
    function showError(message) {
        feedback.innerHTML =
            '<div class="alert alert-danger">' + message + '</div>';
    }

});


//Product filtering
/* =========================
   PRODUCT FILTER FUNCTION
   ========================= */

// Select buttons and products
const buttons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product");

// Loop through each filter button
buttons.forEach(button => {

    button.addEventListener("click", function() {

        // Get selected category
        const category = this.getAttribute("data-category");

        // Loop through products
        products.forEach(product => {

            if (category === "all" || product.dataset.category === category) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

    });

});


/* =========================
   CHECKLIST TOGGLE FUNCTION
   ========================= */

const toggleButton = document.getElementById("toggleChecklist");
const checklist = document.getElementById("checklist");

toggleButton.addEventListener("click", function() {

    if (checklist.style.display === "none") {
        checklist.style.display = "block";
        toggleButton.textContent = "Hide Gear Checklist";
    } else {
        checklist.style.display = "none";
        toggleButton.textContent = "Show Gear Checklist";
    }

});



/* References: w3Schools: https://www.w3schools.com/js/default.asp
				 YouTube/w3Schools:https://www.youtube.com/playlist?list=PLP9IO4UYNF0WWmZpE3W33vVPRl2GvjEqz
				 Bootstrap: https://getbootstrap.com/docs/5.3/getting-started/javascript/#selectors
							https://getbootstrap.com/docs/5.3/getting-started/javascript/#events
							https://getbootstrap.com/docs/5.3/getting-started/javascript/#asynchronous-functions-and-transitions */