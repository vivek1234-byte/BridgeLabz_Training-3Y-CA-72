/*
 * Q3 – Interactive FAQ
 * 1. Click on a question -> toggle answer visibility.
 * 2. Hover -> change question color.
 * 3. Double-click question -> collapse all answers.
 * 4. Focus on answer input (if any) -> highlight parent question.
 * 5. Blur from input -> reset background color.
 */

$(document).ready(function () {
    // 1. Click on a question -> toggle the corresponding answer panel
    $(".faq-question").on("click", function () {
        $(this).next(".faq-answer").stop(true, true).slideToggle(200);
    });

    // 2. Hover -> change question text color on mouseenter and restore on mouseleave
    $(".faq-question").hover(
        function () {
            $(this).css("color", "#2563eb");
        },
        function () {
            $(this).css("color", "#1e293b");
        }
    );

    // 3. Double-click any question -> collapse all open answers across the FAQ
    $(".faq-question").on("dblclick", function () {
        $(".faq-answer").stop(true, true).slideUp(200);
    });

    // 4. Focus on an answer input -> traverse up to .faq-item and highlight its question
    $(".faq-input").on("focus", function () {
        $(this)
            .closest(".faq-item")
            .find(".faq-question")
            .css("background-color", "#dbeafe");
    });

    // 5. Blur from the input -> reset the parent question's background color
    $(".faq-input").on("blur", function () {
        $(this)
            .closest(".faq-item")
            .find(".faq-question")
            .css("background-color", "");
    });
});
