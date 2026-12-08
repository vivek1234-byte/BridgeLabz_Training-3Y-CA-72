/*
 * Q4 – Multi-API Dashboard (Fetch + Promise.all)
 * Endpoints on port 3004: /users, /orders, /products
 */

const BASE_URL = "http://localhost:3004";
const warningBanner = document.getElementById("warningBanner");
const usersMetric = document.getElementById("usersMetric");
const ordersMetric = document.getElementById("ordersMetric");
const productsMetric = document.getElementById("productsMetric");

function showSkeletons() {
    const skeletonMarkup = '<div class="skeleton"></div>';
    usersMetric.innerHTML = skeletonMarkup;
    ordersMetric.innerHTML = skeletonMarkup;
    productsMetric.innerHTML = skeletonMarkup;
    warningBanner.style.display = "none";
}

function safeFetchEndpoint(url) {
    return fetch(url)
        .then((response) => {
            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }
            return response.json();
        })
        .then((data) => ({ ok: true, count: data.length }))
        .catch(() => ({ ok: false, count: null }));
}

async function loadDashboard(simulateError = false) {
    showSkeletons();

    const endpoints = [
        BASE_URL + "/users",
        simulateError ? BASE_URL + "/orders-broken-endpoint" : BASE_URL + "/orders",
        BASE_URL + "/products"
    ];

    // Load all 3 endpoints simultaneously with Fetch + Promise.all
    const [usersResult, ordersResult, productsResult] = await Promise.all(
        endpoints.map((url) => safeFetchEndpoint(url))
    );

    usersMetric.textContent = usersResult.ok ? usersResult.count : "N/A";
    ordersMetric.textContent = ordersResult.ok ? ordersResult.count : "N/A";
    productsMetric.textContent = productsResult.ok ? productsResult.count : "N/A";

    if (!usersResult.ok || !ordersResult.ok || !productsResult.ok) {
        warningBanner.textContent = "Some data could not be loaded.";
        warningBanner.style.display = "block";
    }
}

document.getElementById("reloadBtn").addEventListener("click", () => loadDashboard(false));
document.getElementById("simulateFailureBtn").addEventListener("click", () => loadDashboard(true));

loadDashboard(false);
