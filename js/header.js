document.addEventListener("DOMContentLoaded", async () => {
    const headerContainer = document.getElementById("header");

    if (!headerContainer) return;

    try {
        const response = await fetch("/header.html");

        if (!response.ok) {
            throw new Error("Could not load header.html");
        }

        headerContainer.innerHTML = await response.text();

        // Get the current page filename
        const currentPage = window.location.pathname.split("/").pop() || "index.html";

        // Find the navigation links
        const navLinks = headerContainer.querySelectorAll(".nav-links a");

        navLinks.forEach(link => {
            const linkPage = link.getAttribute("href").split("/").pop();

            if (linkPage === currentPage) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

    } catch (error) {
        console.error("Error loading header:", error);
    }
});
