// =====================================
// OWNER DASHBOARD FRONTEND
// DEMONSTRATION DATA ONLY
// =====================================


// MOBILE SIDEBAR

const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");

if (sidebar && sidebarToggle) {

    sidebarToggle.addEventListener("click", () => {

        const isOpen = sidebar.classList.toggle("open");

        sidebarToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

}


// CLOSE SIDEBAR WHEN A LINK IS SELECTED

document.querySelectorAll(".sidebar-link[href^='#']").forEach((link) => {

    link.addEventListener("click", () => {

        document.querySelectorAll(".sidebar-link").forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");

        if (sidebar) {
            sidebar.classList.remove("open");
        }

        if (sidebarToggle) {
            sidebarToggle.setAttribute("aria-expanded", "false");
        }

    });

});


// ACTIVE SECTION HIGHLIGHTING

const dashboardSections = document.querySelectorAll(
    ".dashboard-section"
);

const navigationLinks = document.querySelectorAll(
    ".sidebar-link[href^='#']"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                navigationLinks.forEach((link) => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${entry.target.id}`
                    );

                });

            }

        });

    }, {
        rootMargin: "-20% 0px -65% 0px"
    });

    dashboardSections.forEach((section) => {
        sectionObserver.observe(section);
    });

}


// DEMONSTRATION COUNTERS

let educationTotal = 2;
let experienceTotal = 1;
let projectTotal = 3;

function updateStatistics() {

    document.getElementById("educationCount").textContent =
        educationTotal;

    document.getElementById("experienceCount").textContent =
        experienceTotal;

    document.getElementById("projectCount").textContent =
        projectTotal;

}


// PROFILE FORM

const profileForm = document.getElementById("profileForm");

if (profileForm) {

    profileForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("profileName").value.trim();

        if (!name) return;

        document.getElementById("profileFeedback").textContent =
            "Profile preview updated. Database saving will be available in Phase 8.";

    });

}


// SAFE TEXT ELEMENT HELPER

function createTextElement(tag, className, value) {

    const element = document.createElement(tag);

    element.className = className;

    // textContent prevents entered text from being interpreted as HTML.
    element.textContent = value;

    return element;

}


// EDUCATION FORM

const educationForm = document.getElementById("educationForm");

if (educationForm) {

    educationForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const qualification =
            document.getElementById("educationQualification").value.trim();

        const institution =
            document.getElementById("educationInstitution").value.trim();

        const year =
            document.getElementById("educationYear").value.trim();

        if (!qualification || !institution || !year) return;

        const item = document.createElement("article");
        item.className = "management-item";

        item.appendChild(
            createTextElement("h4", "", qualification)
        );

        item.appendChild(
            createTextElement("p", "", `${institution} | ${year}`)
        );

        document.getElementById("educationList").appendChild(item);

        educationTotal++;
        updateStatistics();

        educationForm.reset();

    });

}


// EXPERIENCE FORM

const experienceForm = document.getElementById("experienceForm");

if (experienceForm) {

    experienceForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const role =
            document.getElementById("experienceRole").value.trim();

        const company =
            document.getElementById("experienceCompany").value.trim();

        const description =
            document.getElementById("experienceDescription").value.trim();

        if (!role || !company || !description) return;

        const item = document.createElement("article");
        item.className = "management-item";

        item.appendChild(
            createTextElement("h4", "", role)
        );

        item.appendChild(
            createTextElement("p", "", company)
        );

        item.appendChild(
            createTextElement("p", "", description)
        );

        document.getElementById("experienceList").appendChild(item);

        experienceTotal++;
        updateStatistics();

        experienceForm.reset();

    });

}


// PROJECT FORM

const projectForm = document.getElementById("projectForm");

if (projectForm) {

    projectForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name =
            document.getElementById("projectName").value.trim();

        const category =
            document.getElementById("projectCategory").value;

        const description =
            document.getElementById("projectDescription").value.trim();

        const status =
            document.getElementById("projectStatus").value;

        if (!name || !category || !description || !status) return;

        const item = document.createElement("article");
        item.className = "management-item";

        item.appendChild(
            createTextElement("h4", "", name)
        );

        item.appendChild(
            createTextElement("p", "", `${category} | ${status}`)
        );

        item.appendChild(
            createTextElement("p", "", description)
        );

        document.getElementById("projectList").appendChild(item);

        projectTotal++;
        updateStatistics();

        projectForm.reset();

    });

}


// INITIALISE DASHBOARD

updateStatistics();


// LOGOUT PREVIEW

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", () => {

        alert(
            "Real logout and session termination will be implemented in Phase 8. This dashboard is currently a frontend preview."
        );

    });

}
