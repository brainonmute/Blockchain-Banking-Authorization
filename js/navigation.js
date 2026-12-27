// KANENUS - Sidebar Navigation
const navigationButtons = document.querySelectorAll("[data-section]");
const contentSections = document.querySelectorAll(".content-section");

navigationButtons.forEach((button) => {
    button.addEventListener("click", () => {

        const targetSection = button.dataset.section;

        // Hide all sections
        contentSections.forEach((section) => {
            section.hidden = true;
        });

        // Remove active style from all navigation buttons
        navigationButtons.forEach((navButton) => {
            navButton.classList.remove("active");
        });

        // Show selected section
        const selectedSection = document.getElementById(targetSection);

        if (selectedSection) {
            selectedSection.hidden = false;
            button.classList.add("active");
        }
    });
});
