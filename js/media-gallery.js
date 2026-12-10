//KNOWN ISSUE: cannot use "esc" to exit out of video while its playing
document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("media-gallery-placeholder");

    if (!container) return;

    try {
        const response = await fetch("/media-gallery.html");

        if (!response.ok) {
            throw new Error("Could not load media-gallery.html");
        }

        container.innerHTML = await response.text();

        const gallery = container.querySelector(".project-gallery");

        // Read media configuration from the page
        const media = window.projectMedia || [];

        // Generate media elements
        media.forEach(item => {
            if (item.type === "image") {
                const button = document.createElement("button");
                button.className = "gallery-image";
                button.type = "button";

                const img = document.createElement("img");
                img.src = item.src;
                img.alt = item.alt || "";

                button.appendChild(img);
                gallery.appendChild(button);
            }

            if (item.type === "video") {
                const wrapper = document.createElement("button");
                wrapper.className = "gallery-video";
                wrapper.type = "button";

                const iframe = document.createElement("iframe");
                iframe.src = `https://www.youtube-nocookie.com/embed/${item.id}`;
                iframe.title = item.title || "Project video";
                iframe.allowFullscreen = true;

                // Prevent the embedded video from intercepting the gallery click.
                iframe.style.pointerEvents = "none";

                wrapper.appendChild(iframe);
                gallery.appendChild(wrapper);
            }
        });

        initializeLightbox(gallery, media);

    } catch (error) {
        console.error("Error loading project gallery:", error);
    }
});

function initializeLightbox(gallery, media) {
    const dialog = document.createElement("dialog");
    dialog.className = "image-lightbox";

    dialog.innerHTML = `
        <button class="lightbox-close" aria-label="Close">&times;</button>
        <button class="lightbox-prev" aria-label="Previous media">&#10094;</button>
        <div class="lightbox-content"></div>
        <button class="lightbox-next" aria-label="Next media">&#10095;</button>
        <div class="lightbox-counter"></div>
    `;

    document.body.appendChild(dialog);

    const content = dialog.querySelector(".lightbox-content");
    const counter = dialog.querySelector(".lightbox-counter");

    let index = 0;

    function showMedia(newIndex) {
        index = (newIndex + media.length) % media.length;

        content.innerHTML = "";

        const item = media[index];

        if (item.type === "image") {
            const img = document.createElement("img");
            img.src = item.src;
            img.alt = item.alt || "";
            content.appendChild(img);
        } else if (item.type === "video") {
            const iframe = document.createElement("iframe");
            iframe.src = `https://www.youtube-nocookie.com/embed/${item.id}`;
            iframe.title = item.title || "Project video";
            iframe.allow = "encrypted-media; picture-in-picture";
            iframe.allowFullscreen = true;
            content.appendChild(iframe);
        }

        counter.textContent = `${index + 1} / ${media.length}`;
    }

    gallery.querySelectorAll(".gallery-image, .gallery-video").forEach((element, i) => {
        element.addEventListener("click", () => {
            showMedia(i);
            dialog.showModal();
        });
    });

    function closeLightbox() {
        dialog.close();
        content.innerHTML = "";
    }

    dialog.querySelector(".lightbox-close").addEventListener("click", closeLightbox);

    dialog.querySelector(".lightbox-prev").addEventListener("click", () => {
        showMedia(index - 1);
    });

    dialog.querySelector(".lightbox-next").addEventListener("click", () => {
        showMedia(index + 1);
    });

    dialog.addEventListener("click", event => {
        if (event.target === dialog) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", event => {
        if (!dialog.open) return;

        if (event.key === "ArrowLeft") {
            showMedia(index - 1);
        }

        if (event.key === "ArrowRight") {
            showMedia(index + 1);
        }
    });
}