/*
 * Q1 – Real-Time Live Search (jQuery AJAX)
 * Endpoint: http://localhost:3001/products?q=value
 */

$(document).ready(function () {
    const API_URL = "http://localhost:3001/products";
    const $searchInput = $("#searchInput");
    const $loading = $("#loadingIndicator");
    const $results = $("#resultsContainer");
    let activeRequest = null;

    function renderProducts(products) {
        $results.empty();

        if (!products || products.length === 0) {
            $results.html('<p class="status-msg">No products found</p>');
            return;
        }

        products.forEach(function (product) {
            const $card = $('<article class="product-card"></article>');
            const $img = $("<img>").attr("src", product.image).attr("alt", product.name);
            const $name = $('<h2 class="product-name"></h2>').text(product.name);
            const $price = $('<p class="product-price"></p>').text("$" + Number(product.price).toFixed(2));

            $card.append($img, $name, $price);
            $results.append($card);
        });
    }

    function fetchProducts(queryValue) {
        // Abort previous in-flight request to avoid stale race conditions while typing
        if (activeRequest && activeRequest.readyState !== 4) {
            activeRequest.abort();
        }

        $loading.show();

        const requestUrl = API_URL + "?q=" + encodeURIComponent(queryValue);

        activeRequest = $.ajax({
            url: requestUrl,
            method: "GET",
            dataType: "json",
            success: function (data) {
                renderProducts(data);
            },
            error: function (_xhr, status) {
                if (status === "abort") return;
                $results.html(
                    '<p class="status-msg error-msg">Unable to connect to JSON Server on port 3001. Run: npx json-server@0.17.4 --watch db.json --port 3001</p>'
                );
            },
            complete: function () {
                $loading.hide();
            }
        });
    }

    // Load all products initially
    fetchProducts("");

    // Send GET ?q=value instantly as the user types
    $searchInput.on("input", function () {
        const value = $(this).val().trim();
        fetchProducts(value);
    });
});
