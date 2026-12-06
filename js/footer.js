document.addEventListener("DOMContentLoaded", async () => {
    const footerContainer = document.getElementById("footer");

    if (!footerContainer) return;

    try {
        const response = await fetch("/footer.html");

        if (!response.ok) {
            throw new Error("Could not load footer.html");
        }

        footerContainer.innerHTML = await response.text();
    } catch (error) {
        console.error("Error loading footer:", error);
    }
});