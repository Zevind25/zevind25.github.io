
const featuredContainer = document.getElementById("featured-projects");

async function loadFeaturedProjects() {
    const pages = ["games.html", "projects.html"];

    for (const page of pages) {
        try {
            const response = await fetch(page);
            const html = await response.text();

            const documentCopy = new DOMParser().parseFromString(
                html,
                "text/html"
            );

            const projects = documentCopy.querySelectorAll(
                '.project-card[data-featured="true"]'
            );

            projects.forEach(project => {
                featuredContainer.appendChild(
                    document.importNode(project, true)
                );
            });
        } catch (error) {
            console.error(`Couldn't load projects from ${page}:`, error);
        }
    }

    // Load thumbnails for the newly added cards
    if (window.loadProjectThumbnails) {
        window.loadProjectThumbnails(featuredContainer);
    }
}

loadFeaturedProjects();
