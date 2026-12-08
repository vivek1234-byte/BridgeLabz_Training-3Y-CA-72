/*
 * Q9 – Multi-JQuery Widgets
 * 1. Version 1 -> handles carousel slider rotation.
 * 2. Version 2 -> manages modal popups for notifications.
 * 3. Version 1 -> highlights active widget.
 * 4. Version 2 -> attaches tooltips on hover.
 * 5. Use jQuery.noConflict() -> ensure both versions operate simultaneously.
 */

// 5. Isolate Version 1 (1.12.4) inside its own IIFE using `jq1`
(function ($) {
    $(function () {
        $("#v1Status").text("Version 1 Active: jQuery " + $.fn.jquery);

        // 1. Carousel slider rotation handled by Version 1
        const $slides = $(".carousel-slide");
        let slideIndex = 0;

        function showSlide(nextIndex) {
            $slides.eq(slideIndex).removeClass("active").hide();
            slideIndex = (nextIndex + $slides.length) % $slides.length;
            $slides.eq(slideIndex).addClass("active").fadeIn(250);
        }

        $("#nextSlideBtn").on("click", function () {
            showSlide(slideIndex + 1);
        });

        $("#prevSlideBtn").on("click", function () {
            showSlide(slideIndex - 1);
        });

        // Automatically advance carousel every 4 seconds
        setInterval(function () {
            showSlide(slideIndex + 1);
        }, 4000);

        // 3. Highlight active widget when clicked (Version 1)
        $(".widget-box").on("click", function () {
            $(".widget-box").removeClass("active-widget");
            $(this).addClass("active-widget");
        });
    });
})(jq1);

// 5. Isolate Version 2 (3.7.1) inside its own IIFE using `jq2`
(function ($) {
    $(function () {
        $("#v2Status").text("Version 2 Active: jQuery " + $.fn.jquery);

        // 2. Manage notification modal popups using Version 2
        $("#openModalBtn").on("click", function () {
            $("#notificationModal").css("display", "flex").hide().fadeIn(200);
        });

        $("#closeModalBtn").on("click", function () {
            $("#notificationModal").fadeOut(200);
        });

        $("#notificationModal").on("click", function (event) {
            if (event.target === this) {
                $(this).fadeOut(200);
            }
        });

        // 4. Attach hover tooltips to widgets using Version 2
        const $tooltip = $("#hoverTooltip");

        $(".widget-box").on("mouseenter", function (event) {
            const message = $(this).attr("data-tooltip");
            $tooltip.text(message).css({
                top: event.clientY + 14 + "px",
                left: event.clientX + 14 + "px"
            }).stop(true, true).fadeIn(120);
        }).on("mousemove", function (event) {
            $tooltip.css({
                top: event.clientY + 14 + "px",
                left: event.clientX + 14 + "px"
            });
        }).on("mouseleave", function () {
            $tooltip.stop(true, true).fadeOut(100);
        });
    });
})(jq2);
