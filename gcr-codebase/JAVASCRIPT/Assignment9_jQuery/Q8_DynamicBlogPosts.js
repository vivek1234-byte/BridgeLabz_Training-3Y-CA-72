/*
 * Q8 – Dynamic Blog Posts
 * 1. "Add New Post" -> append a new post to the list.
 * 2. "Prepend Featured Post" -> add a post at the top.
 * 3. "Remove Last Post" -> delete last element.
 * 4. Add tags to posts -> use .before()/.after() for placement.
 * 5. Highlight posts with specific keywords dynamically.
 */

$(document).ready(function () {
    let postCounter = 6;

    // Helper: create a semantic <article> blog post element
    function buildPostElement(title, body, isFeatured) {
        const $article = $('<article class="blog-post"></article>');
        if (isFeatured) {
            $article.addClass("featured-post");
        }
        $article.append($('<h2 class="post-title"></h2>').text(title));
        $article.append($('<p class="post-body"></p>').text(body));
        return $article;
    }

    // 1. "Add New Post" -> append a new post at the bottom of #blogList
    $("#addPostBtn").on("click", function () {
        const title = $("#postTitleInput").val().trim() || "New Community Post #" + postCounter;
        const body = $("#postBodyInput").val().trim() || "Fresh insights published via the dynamic blog admin panel.";
        postCounter += 1;

        $("#blogList").append(buildPostElement(title, body, false));
        $("#postTitleInput").val("");
        $("#postBodyInput").val("");
    });

    // 2. "Prepend Featured Post" -> insert a highlighted featured post at the top
    $("#prependFeaturedBtn").on("click", function () {
        const title = $("#postTitleInput").val().trim() || "Featured: Editor's Pick #" + postCounter;
        const body = $("#postBodyInput").val().trim() || "Pinned to the top of the feed using jQuery .prepend().";
        postCounter += 1;

        const $featured = buildPostElement(title, body, true);
        // Add a featured badge before the title using .before()
        $featured.find(".post-title").before('<span class="post-tag">FEATURED</span>');
        $("#blogList").prepend($featured);
        $("#postTitleInput").val("");
        $("#postBodyInput").val("");
    });

    // 3. "Remove Last Post" -> remove the last .blog-post element
    $("#removeLastBtn").on("click", function () {
        $("#blogList .blog-post").last().fadeOut(180, function () {
            $(this).remove();
        });
    });

    // 4. Add tags to posts using .before() and .after()
    $("#addTagsBtn").on("click", function () {
        const tagText = $("#postTagInput").val().trim() || "#WebDev";
        const $posts = $("#blogList .blog-post");

        $posts.each(function () {
            const $title = $(this).find(".post-title");
            const $body = $(this).find(".post-body");

            // Insert a tag pill before the post title using .before()
            $('<span class="post-tag"></span>').text(tagText).insertBefore($title);

            // Insert a timestamp note after the post body using .after() if not already present
            if ($(this).find(".post-footer-note").length === 0) {
                $body.after('<div class="post-footer-note">Tagged dynamically via .before() / .after()</div>');
            }
        });
    });

    // 5. Dynamically highlight posts containing the entered keyword
    function applyKeywordHighlight() {
        const keyword = $("#keywordInput").val().trim().toLowerCase();
        $("#blogList .blog-post").each(function () {
            const text = $(this).text().toLowerCase();
            if (keyword && text.indexOf(keyword) !== -1) {
                $(this).addClass("keyword-highlight");
            } else {
                $(this).removeClass("keyword-highlight");
            }
        });
    }

    $("#highlightKeywordBtn").on("click", applyKeywordHighlight);
    $("#keywordInput").on("keyup", applyKeywordHighlight);
});
