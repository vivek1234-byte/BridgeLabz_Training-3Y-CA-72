/*
 * Q2 – Employee Status Dashboard (XMLHttpRequest + PATCH)
 * Endpoint: http://localhost:3002/employees
 */

const API_URL = "http://localhost:3002/employees";
const tableBody = document.getElementById("employeeTableBody");
const errorBanner = document.getElementById("errorBanner");

function showError(message) {
    errorBanner.textContent = message;
    errorBanner.style.display = "block";
}

function clearError() {
    errorBanner.textContent = "";
    errorBanner.style.display = "none";
}

function updateRowUI(row, status) {
    const statusPill = row.querySelector(".status-pill");
    const button = row.querySelector(".toggle-btn");

    statusPill.textContent = status;
    statusPill.className = "status-pill " + (status === "active" ? "status-active" : "status-inactive");

    button.dataset.status = status;
    if (status === "active") {
        button.textContent = "Set Inactive";
        button.className = "toggle-btn deactivate";
    } else {
        button.textContent = "Set Active";
        button.className = "toggle-btn";
    }
}

function renderEmployees(employees) {
    tableBody.innerHTML = "";
    employees.forEach((emp) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${emp.id}</td>
            <td></td>
            <td><span class="status-pill"></span></td>
            <td><button class="toggle-btn" type="button" data-id="${emp.id}"></button></td>
        `;
        row.children[1].textContent = emp.name;
        updateRowUI(row, emp.status);
        tableBody.appendChild(row);
    });
}

// Fetch all employees using XMLHttpRequest GET
function loadEmployees() {
    clearError();
    const xhr = new XMLHttpRequest();
    xhr.open("GET", API_URL, true);

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            const employees = JSON.parse(xhr.responseText);
            renderEmployees(employees);
        } else {
            showError("Failed to fetch employees (HTTP " + xhr.status + ").");
        }
    };

    xhr.onerror = function () {
        showError("Unable to reach JSON Server on port 3002.");
    };

    xhr.send();
}

// Toggle employee status optimistically and persist via XMLHttpRequest PATCH
tableBody.addEventListener("click", (event) => {
    const button = event.target.closest(".toggle-btn");
    if (!button) return;

    clearError();
    const row = button.closest("tr");
    const empId = button.dataset.id;
    const previousStatus = button.dataset.status;
    const nextStatus = previousStatus === "active" ? "inactive" : "active";

    // Immediately update UI to reflect new status
    updateRowUI(row, nextStatus);

    const xhr = new XMLHttpRequest();
    xhr.open("PATCH", API_URL + "/" + encodeURIComponent(empId), true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {
        if (xhr.status < 200 || xhr.status >= 300) {
            // Revert UI on server error
            updateRowUI(row, previousStatus);
            showError("Update failed (HTTP " + xhr.status + "). Status reverted.");
        }
    };

    xhr.onerror = function () {
        // Revert UI on network failure
        updateRowUI(row, previousStatus);
        showError("Network error while updating status. Reverted UI change.");
    };

    xhr.send(JSON.stringify({ status: nextStatus }));
});

loadEmployees();
