// ======================================
// PHASE 4 - PROJECT CATEGORY FILTERS
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    const noProjectsMessage = document.getElementById("noProjects");

    if (!filterButtons.length || !projectCards.length) {
        return;
    }

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;

            filterButtons.forEach(item => {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            let visibleProjects = 0;

            projectCards.forEach(card => {

                const categories = card.dataset.category
                    .split(" ");

                const shouldDisplay =
                    selectedFilter === "all" ||
                    categories.includes(selectedFilter);

                card.hidden = !shouldDisplay;

                if (shouldDisplay) {
                    visibleProjects++;
                }

            });

            if (noProjectsMessage) {
                noProjectsMessage.hidden = visibleProjects !== 0;
            }

        });

    });

}
