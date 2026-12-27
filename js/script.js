// Get feedback form
const feedbackForm = document.getElementById("feedbackForm");

// Load saved feedback
let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

// Display feedback
function displayFeedback() {
    const feedbackList = document.getElementById("feedbackList");

    if (!feedbackList) return;

    feedbackList.innerHTML = "";

    feedbacks.forEach((feedback, index) => {
        const card = document.createElement("div");
        card.className = "feedback-card";

        const name = document.createElement("h5");
        name.textContent = feedback.name;

        const rating = document.createElement("p");
        rating.textContent = "Rating: " + feedback.rating + "/5";

        const message = document.createElement("p");
        message.textContent = feedback.message;

        card.append(name, rating, message);
        feedbackList.appendChild(card);
    });
}

// Submit feedback
if (feedbackForm) {
    feedbackForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const rating = document.getElementById("rating").value;
        const message = document.getElementById("message").value.trim();

        if (name.length < 2 || !email.includes("@") ||
            rating === "" || message.length < 5) {
            alert("Please enter valid feedback!");
            return;
        }

        const newFeedback = {
            name: name,
            email: email,
            rating: rating,
            message: message
        };

        feedbacks.push(newFeedback);

        localStorage.setItem(
            "feedbacks",
            JSON.stringify(feedbacks)
        );

        displayFeedback();

        feedbackForm.reset();

        alert("Thank you! Your feedback was submitted successfully.");
    });
}

// Show saved feedback
displayFeedback();