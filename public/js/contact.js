// ======================================
// PHASE 5 - CONTACT FORM FUNCTIONALITY
// ======================================

// CHANGE THIS TO YOUR REAL EMAIL ADDRESS
const CONTACT_EMAIL = "your.email@example.com";

document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");
    const submitButton = document.querySelector(".contact-submit");

    if (!contactForm || !feedback || !submitButton) {
        return;
    }

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        // Check browser form validation
        if (!contactForm.reportValidity()) {
            return;
        }

        // Collect form information
        const fullName = document
            .getElementById("fullName")
            .value.trim();

        const visitorEmail = document
            .getElementById("email")
            .value.trim();

        const subject = document
            .getElementById("subject")
            .value;

        const message = document
            .getElementById("message")
            .value.trim();

        // Additional validation
        if (
            fullName.length < 2 ||
            visitorEmail.length === 0 ||
            message.length < 10
        ) {

            showFeedback(
                "Please check your details and complete all required fields.",
                "error"
            );

            return;
        }

        // Check whether the owner has configured an email
        if (
            CONTACT_EMAIL === "your.email@example.com" ||
            !CONTACT_EMAIL.includes("@")
        ) {

            showFeedback(
                "The website owner needs to configure the contact email in js/contact.js.",
                "error"
            );

            return;
        }

        // Prepare the email content
        const emailSubject = encodeURIComponent(
            subject + " - Website enquiry from " + fullName
        );

        const emailBody = encodeURIComponent(
            "Name: " + fullName + "\n" +
            "Email: " + visitorEmail + "\n" +
            "Subject: " + subject + "\n\n" +
            "Message:\n" + message
        );

        // Build the email application link
        const mailtoLink =
            "mailto:" + CONTACT_EMAIL +
            "?subject=" + emailSubject +
            "&body=" + emailBody;

        showFeedback(
            "Your email application will open with your message prepared. Please review and send it there.",
            "success"
        );

        // Open the visitor's default email application
        window.location.href = mailtoLink;

    });

    // Display feedback messages
    function showFeedback(message, type) {

        feedback.textContent = message;

        feedback.className = "form-feedback " + type;

    }

});
