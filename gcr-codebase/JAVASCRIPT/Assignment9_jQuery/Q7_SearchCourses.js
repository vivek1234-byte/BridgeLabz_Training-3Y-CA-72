/*
 * Q7 – Search Courses
 * 1. Search input filters courses in real-time using .keyup().
 * 2. Highlight matched text using .css().
 * 3. Toggle visibility of courses not matching search.
 * 4. Show count of matched courses dynamically.
 * 5. Clear search -> reset list to show all courses.
 */

$(document).ready(function () {
    const $cards = $(".course-card");
    const totalCourses = $cards.length;

    // Cache original plain-text title and metadata so highlighting never corrupts markup
    $cards.each(function () {
        const $card = $(this);
        $card.data("raw-title", $card.find(".course-title").text());
        $card.data("raw-meta", $card.find(".course-meta").text());
    });

    // Helper: escape regex special characters in user search query
    function escapeRegex(text) {
        return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    // 2. Helper: safely replace text with highlighted <span class="match-text"> nodes styled via .css()
    function applyHighlight($element, rawText, query) {
        if (!query) {
            $element.text(rawText);
            return;
        }
        const regex = new RegExp("(" + escapeRegex(query) + ")", "gi");
        const parts = rawText.split(regex);
        $element.empty();

        parts.forEach(function (part) {
            if (part.toLowerCase() === query.toLowerCase()) {
                const $span = $("<span></span>").text(part).css({
                    "background-color": "#fef08a",
                    "color": "#854d0e",
                    "font-weight": "700",
                    "padding": "0 2px",
                    "border-radius": "3px"
                });
                $element.append($span);
            } else {
                $element.append(document.createTextNode(part));
            }
        });
    }

    function filterCourses() {
        const query = $("#courseSearch").val().trim();
        const lowerQuery = query.toLowerCase();
        let matchedCount = 0;

        $cards.each(function () {
            const $card = $(this);
            const rawTitle = $card.data("raw-title");
            const rawMeta = $card.data("raw-meta");
            const combinedText = (rawTitle + " " + rawMeta).toLowerCase();
            const isMatch = combinedText.indexOf(lowerQuery) !== -1;

            // 3. Toggle visibility of matching vs non-matching courses
            $card.toggle(isMatch);

            if (isMatch) {
                matchedCount += 1;
                applyHighlight($card.find(".course-title"), rawTitle, query);
                applyHighlight($card.find(".course-meta"), rawMeta, query);
            }
        });

        // 4. Update dynamic matched course counter and empty state
        $("#courseCount").text("Showing " + matchedCount + " of " + totalCourses + " courses");
        $("#emptyMessage").toggle(matchedCount === 0);
    }

    // 1. Real-time search triggered on .keyup()
    $("#courseSearch").on("keyup", filterCourses);

    // 5. Clear search -> reset input and restore all courses without highlights
    $("#clearSearchBtn").on("click", function () {
        $("#courseSearch").val("").focus();
        filterCourses();
    });
});
