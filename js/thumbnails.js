window.loadProjectThumbnails = function(root = document) {
    root.querySelectorAll(".project-art[data-project]").forEach(card => {
        const project = card.dataset.project;
        const img = card.querySelector("img");
        const span = card.querySelector("span");

        if (!img) return;

        const extensions = ["png", "jpg", "jpeg", "webp", "gif"];
        let index = 0;

        function tryNextImage() {
            if (index >= extensions.length) {
                img.remove();
                return;
            }

            img.src = `images/${project}/THUMBNAIL.${extensions[index++]}`;
        }

        img.onload = () => {
            img.style.display = "block";
            if (span) span.style.display = "none";
        };

        img.onerror = tryNextImage;

        img.style.display = "none";
        tryNextImage();
    });
};

window.loadProjectThumbnails();