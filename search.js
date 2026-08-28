document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.querySelector(".search input");
    const searchIcon = document.querySelector(".search i");

    function executeSearch() {
        const query = searchInput.value.trim().toLowerCase();
        if (query) {
            // Redirect to 1page.html to search in the carousel
            if (!window.location.pathname.endsWith("1page.html")) {
                window.location.href = `1page.html?search=${encodeURIComponent(query)}`;
            } else {
                // Update URL without reloading
                const url = new URL(window.location);
                url.searchParams.set("search", query);
                window.history.pushState({}, "", url);
                
                // If we are already on 1page.html, we need to reload to re-initialize the carousel properly
                window.location.reload();
            }
        } else {
            // Clear search
            if (window.location.pathname.endsWith("1page.html")) {
                window.location.href = '1page.html';
            }
        }
    }

    if (searchInput && searchIcon) {
        searchInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                executeSearch();
            }
        });

        searchIcon.addEventListener("click", () => {
            executeSearch();
        });
    }

    function filterMovies(query) {
        const boxes = document.querySelectorAll(".movies-container .box");

        boxes.forEach(box => {
            const titleElement = box.querySelector("h3");
            if (titleElement) {
                const title = titleElement.textContent.toLowerCase();
                if (title.includes(query)) {
                    box.style.display = "block";
                } else {
                    box.style.display = "none";
                }
            }
        });

        // Hide/show the section if no movies found in this section
        document.querySelectorAll(".movies").forEach(section => {
             let anyVisible = false;
             section.querySelectorAll(".movies-container .box").forEach(b => {
                 if (b.style.display !== "none") anyVisible = true;
             });
             section.style.display = anyVisible ? "block" : "none";
        });
    }

    // On page load, if there's a search param, filter movies
    const urlParams = new URLSearchParams(window.location.search);
    const searchParam = urlParams.get("search");
    if (searchParam && window.location.pathname.endsWith("films.html")) {
        if (searchInput) searchInput.value = searchParam;
        filterMovies(searchParam.toLowerCase());
    }
});
