// ========== LOGIN & SIGNUP SYSTEM ========== //

// Open & Close Modals
function openLoginModal() {
    document.getElementById("loginModal").style.display = "flex";
}

function closeLoginModal() {
    document.getElementById("loginModal").style.display = "none";
}

function openSignupModal() {
    document.getElementById("signupModal").style.display = "flex";
}

function closeSignupModal() {
    document.getElementById("signupModal").style.display = "none";
}

// Close modals when clicking outside
window.onclick = function(event) {
    let loginModal = document.getElementById("loginModal");
    let signupModal = document.getElementById("signupModal");

    if (event.target === loginModal) {
        loginModal.style.display = "none";
    }
    if (event.target === signupModal) {
        signupModal.style.display = "none";
    }
};

// Toggle Password Visibility
function togglePassword(inputId) {
    let passwordInput = document.getElementById(inputId);
    passwordInput.type = (passwordInput.type === "password") ? "text" : "password";
}

// Signup Functionality
function signupUser() {
    let username = document.getElementById("signup-username").value;
    let password = document.getElementById("signup-password").value;

    if (username && password) {
        localStorage.setItem(username, password);
        alert("Signup Successful! You can now log in.");
        closeSignupModal();
    } else {
        alert("Please fill in all fields.");
    }
}

// Login Functionality (with Remember Me)
function loginUser() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let rememberMe = document.getElementById("rememberMe").checked;

    let storedPassword = localStorage.getItem(username);
    if (storedPassword && storedPassword === password) {
        alert("Login Successful! Welcome, " + username);
        if (rememberMe) {
            localStorage.setItem("rememberedUser", username);
        }
        localStorage.setItem("loggedInUser", username);
        closeLoginModal();
        updateAuthUI();
    } else {
        alert("Invalid Username or Password.");
    }
}

// Auto-login if "Remember Me" is enabled
document.addEventListener("DOMContentLoaded", function () {
    let rememberedUser = localStorage.getItem("rememberedUser");
    if (rememberedUser) {
        localStorage.setItem("loggedInUser", rememberedUser);
    }
    updateAuthUI();
});

// Logout Functionality
function logoutUser() {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("rememberedUser");
    alert("Logged out successfully!");
    updateAuthUI();
}

// Update Login/Logout UI
function updateAuthUI() {
    let loggedInUser = localStorage.getItem("loggedInUser");
    let loginBtn = document.querySelector(".login-btn");
    let logoutBtn = document.querySelector(".logout-btn");

    if (loggedInUser) {
        loginBtn.style.display = "none";
        logoutBtn.style.display = "inline-block";
    } else {
        loginBtn.style.display = "inline-block";
        logoutBtn.style.display = "none";
    }
}

// ========== DARK MODE SYSTEM ========== //

// Load Dark Mode Preference
document.addEventListener("DOMContentLoaded", function () {
    let darkMode = localStorage.getItem("darkMode");

    if (darkMode === "enabled") {
        document.body.classList.add("dark-mode");
    }
});

// Toggle Dark Mode and Save Preference
function toggleDarkMode() {
    let darkModeEnabled = document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", darkModeEnabled ? "enabled" : "disabled");
}

// ========== SEARCH FUNCTIONALITY ========== //
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.querySelector(".search-container input");
    const searchButton = document.querySelector(".search-container button");
    const bookSections = document.querySelectorAll("section");

    searchButton.addEventListener("click", function () {
        let query = searchInput.value.toLowerCase().trim();
        let found = false;

        bookSections.forEach(section => {
            let bookTitle = section.querySelector("h2").textContent.toLowerCase();
            if (bookTitle.includes(query)) {
                section.style.display = "block"; 
                found = true;
            } else {
                section.style.display = "none"; 
            }
        });

        if (!found) {
            alert("No matching books found.");
        }
    });

    searchInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            searchButton.click();
        }
    });
});

// ========== BOOK REVIEW SYSTEM ========== //
document.addEventListener("DOMContentLoaded", function () {
    loadReviews();
});

// Submit Book Review
function submitReview(bookId) {
    let reviewInput = document.getElementById(`review-${bookId}`).value;

    if (reviewInput) {
        let reviewData = {
            id: new Date().getTime(),
            review: reviewInput
        };

        let existingReviews = JSON.parse(localStorage.getItem(bookId)) || [];
        existingReviews.push(reviewData);

        localStorage.setItem(bookId, JSON.stringify(existingReviews));
        alert("Review Submitted!");

        document.getElementById(`review-${bookId}`).value = "";
        loadReviews();
    } else {
        alert("Please enter a review and select a rating.");
    }
}

// Load Reviews from Local Storage
function loadReviews() {
    let books = ["book1", "book2", "book3"];

    books.forEach(bookId => {
        let reviewSection = document.getElementById(`reviews-${bookId}`);
        let reviews = JSON.parse(localStorage.getItem(bookId)) || [];

        reviewSection.innerHTML = "<h3>Reviews:</h3>";

        if (reviews.length > 0) {
            reviews.forEach(review => {
                let reviewItem = document.createElement("p");
                reviewItem.innerHTML = `<strong> REVIEWS:</strong> 
                    <span id="review-text-${review.id}">${review.review}</span> 
                    <button onclick="editReview('${bookId}', ${review.id})">✏️ Edit</button>
                    <button onclick="deleteReview('${bookId}', ${review.id})">❌ Delete</button>`;
                reviewSection.appendChild(reviewItem);
            });
        } else {
            reviewSection.innerHTML += "<p>No reviews yet.</p>";
        }
    });
}

// Edit Review
function editReview(bookId, reviewId) {
    let reviewText = document.getElementById(`review-text-${reviewId}`);
    let newReview = prompt("Edit your review:", reviewText.textContent);

    if (newReview) {
        let reviews = JSON.parse(localStorage.getItem(bookId)) || [];
        let reviewIndex = reviews.findIndex(r => r.id === reviewId);
        if (reviewIndex !== -1) {
            reviews[reviewIndex].review = newReview;
            localStorage.setItem(bookId, JSON.stringify(reviews));
            loadReviews();
        }
    }
}

// Delete Review
function deleteReview(bookId, reviewId) {
    let reviews = JSON.parse(localStorage.getItem(bookId)) || [];
    reviews = reviews.filter(review => review.id !== reviewId);

    localStorage.setItem(bookId, JSON.stringify(reviews));
    loadReviews();
}
