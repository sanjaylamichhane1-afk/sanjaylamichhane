// ========================================
// PERSONAL PORTFOLIO
// MAIN JAVASCRIPT
// ========================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

const navLinks = document.querySelectorAll(".nav-link");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        });

    });

}


// 2. AUTOMATIC COPYRIGHT YEAR

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


// 3. PROFILE IMAGE LOADING

const profileImage = document.getElementById("profileImage");

const portraitPlaceholder = document.getElementById(
    "portraitPlaceholder"
);

if (profileImage && portraitPlaceholder) {

    const showProfileImage = () => {

        profileImage.classList.add("loaded");

        portraitPlaceholder.classList.add("hidden");

    };

    profileImage.addEventListener("load", showProfileImage);

    profileImage.addEventListener("error", () => {

        profileImage.classList.remove("loaded");

        portraitPlaceholder.classList.remove("hidden");

    });

    if (profileImage.complete && profileImage.naturalWidth > 0) {

        showProfileImage();

    }

}


// 4. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}

// 5. PRINT / SAVE CV

const printCVButton = document.getElementById("printCV");

if (printCVButton) {

    printCVButton.addEventListener("click", () => {

        window.print();

    });

}

// 6. CONTACT FORM SUBMISSION

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

const submitBtn = document.getElementById("submitBtn");

const contactLoader = document.getElementById("contactLoader");

if (contactForm && formStatus && submitBtn) {

    contactForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const formData = {

            name: contactForm.name.value.trim(),

            email: contactForm.email.value.trim(),

            subject: contactForm.subject.value.trim(),

            message: contactForm.message.value.trim()

        };

        submitBtn.disabled = true;

        submitBtn.textContent = "Sending...";

        formStatus.textContent = "";

        if (contactLoader) {

            contactLoader.style.display = "block";

        }

        try {

            const response = await fetch("/api/messages", {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(formData)

            });

            const result = await response.json();

            if (response.ok) {

                formStatus.style.color = "#4ade80";

                formStatus.textContent = result.message || "Message sent successfully!";

                contactForm.reset();

            } else {

                formStatus.style.color = "#f87171";

                formStatus.textContent = result.error || "Failed to send message. Please try again.";

            }

        } catch (err) {

            formStatus.style.color = "#f87171";

            formStatus.textContent = "Network error. Please try again later.";

        } finally {

            submitBtn.disabled = false;

            submitBtn.textContent = "Send Message";

            if (contactLoader) {

                contactLoader.style.display = "none";

            }

        }

    });

}

// 7. CHAT WIDGET

const crChatToggle = document.getElementById("crChatToggle");

const crCard = document.getElementById("crCard");

const crMessageList = document.getElementById("crMessageList");

const crMessageInput = document.getElementById("crMessageInput");

const crSendButton = document.getElementById("crSendButton");

if (crChatToggle && crCard && crMessageList && crMessageInput && crSendButton) {

    let isOpen = false;

    crChatToggle.addEventListener("click", () => {

        isOpen = !isOpen;

        crCard.classList.toggle("open", isOpen);

    });

    function addCrMessage(text, sent = false) {

        const li = document.createElement("li");

        li.textContent = text;

        if (sent) {

            li.classList.add("sent");

        }

        crMessageList.appendChild(li);

        crMessageList.scrollTop = crMessageList.scrollHeight;

    }

    function sendCrMessage() {

        const text = crMessageInput.value.trim();

        if (!text) return;

        addCrMessage(text, true);

        crMessageInput.value = "";

        // Simulate a reply
        setTimeout(() => {

            addCrMessage("Thanks for your message! I'll get back to you soon.");

        }, 1000);

    }

    crSendButton.addEventListener("click", sendCrMessage);

    crMessageInput.addEventListener("keypress", (e) => {

        if (e.key === "Enter") {

            sendCrMessage();

        }

    });

}

// 8. ACTIVE NAVIGATION LINKS


const sections = document.querySelectorAll(
    "main section[id]"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const sectionId = entry.target.id;

                    navLinks.forEach(link => {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            `#${sectionId}`
                        ) {

                            link.classList.add("active");

                        }

                    });

                }

            });

        },
        {
            rootMargin: "-30% 0px -60% 0px"
        }
    );

    sections.forEach(section => {

        sectionObserver.observe(section);

    });

}
