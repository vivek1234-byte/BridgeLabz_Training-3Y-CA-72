/*
 * Q4 – Special Offer Banner
 * 1. "Hide" button -> hide specific banners.
 * 2. "Show" button -> show hidden banners.
 * 3. "Slide Up/Down" buttons -> toggle banners.
 * 4. "Fade In/Fade Out" -> show/hide banners gradually.
 * 5. Automatically rotate through banners every 5 seconds using .fadeIn()/.fadeOut().
 */

$(document).ready(function () {
    // 1. Hide specific banners (individual "Hide" buttons + category Hide button)
    $(".hide-single").on("click", function () {
        $(this).closest(".offer-banner").hide();
    });

    $("#hideSpecificBtn").on("click", function () {
        $('.offer-banner[data-category="flash"], .offer-banner[data-category="student"]').hide();
    });

    // 2. Show all hidden banners
    $("#showAllBtn").on("click", function () {
        $(".offer-banner").show();
    });

    // 3. Slide Up / Slide Down buttons
    $("#slideUpBtn").on("click", function () {
        $(".offer-banner").stop(true, true).slideUp(350);
    });

    $("#slideDownBtn").on("click", function () {
        $(".offer-banner").stop(true, true).slideDown(350);
    });

    // 4. Fade Out / Fade In buttons
    $("#fadeOutBtn").on("click", function () {
        $(".offer-banner").stop(true, true).fadeOut(600);
    });

    $("#fadeInBtn").on("click", function () {
        $(".offer-banner").stop(true, true).fadeIn(600);
    });

    // 5. Automatically rotate through the 5 spotlight banners every 5 seconds
    const $slides = $(".rotator-slide");
    let currentIndex = 0;

    setInterval(function () {
        const $currentSlide = $slides.eq(currentIndex);
        currentIndex = (currentIndex + 1) % $slides.length;
        const $nextSlide = $slides.eq(currentIndex);

        // Fade out the current banner, then fade in the next banner
        $currentSlide.fadeOut(400, function () {
            $nextSlide.fadeIn(400);
        });
    }, 5000);
});
