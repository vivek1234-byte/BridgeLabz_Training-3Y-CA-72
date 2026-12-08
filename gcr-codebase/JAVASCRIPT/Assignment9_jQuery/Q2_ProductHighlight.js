/*
 * Q2 – Product Highlight
 * 1. Click on a product -> highlight background.
 * 2. Hover over a product -> show additional product details.
 * 3. Clicking a "Favorite" icon -> toggles a "selected" class.
 * 4. Apply different styles to products with discounts using attribute selector.
 * 5. Show an alert if a product is out of stock (using data attribute).
 */

$(document).ready(function () {
    // 4. Use jQuery attribute selector [data-discount] to style discounted products
    $(".product-card[data-discount]")
        .addClass("discounted-item")
        .css({
            "border-color": "#22c55e",
            "background-image": "linear-gradient(to bottom right, #ffffff, #f0fdf4)"
        });

    // Also visually dim out-of-stock cards using the [data-stock="0"] attribute selector
    $('.product-card[data-stock="0"]').css("opacity", "0.8");

    // 1 & 5. Click on a product -> highlight background, and alert if out of stock
    $(".product-card").on("click", function () {
        const $card = $(this);
        const productName = $card.find("h2").text();
        const stockCount = Number($card.data("stock"));

        // Toggle highlight background on the clicked product
        $card.toggleClass("highlighted");

        // 5. Read data-stock attribute; alert if item is out of stock
        if (stockCount === 0) {
            alert(productName + " is currently out of stock!");
        }
    });

    // 2. Hover over a product -> slide down additional details on enter, slide up on leave
    $(".product-card").hover(
        function () {
            $(this).find(".product-details").stop(true, true).slideDown(180);
        },
        function () {
            $(this).find(".product-details").stop(true, true).slideUp(180);
        }
    );

    // 3. Clicking the Favorite icon toggles the "selected" class without triggering card click
    $(".favorite-btn").on("click", function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
    });
});
