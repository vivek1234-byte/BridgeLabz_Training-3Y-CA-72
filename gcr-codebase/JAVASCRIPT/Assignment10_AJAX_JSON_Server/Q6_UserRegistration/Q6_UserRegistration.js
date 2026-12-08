/*
 * Q6 – User Registration With Duplicate Check (Axios + GET + POST)
 * Endpoint: http://localhost:3006/users
 */

const API_URL = "http://localhost:3006/users";
const registerForm = document.getElementById("registerForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const statusMessage = document.getElementById("statusMessage");
const usersList = document.getElementById("registeredUsersList");

function showFeedback(text, type) {
    statusMessage.textContent = text;
    statusMessage.className = "feedback " + type;
    statusMessage.style.display = "block";
}

async function refreshUsersList() {
    try {
        const response = await axios.get(API_URL);
        usersList.innerHTML = "";
        response.data.forEach((user) => {
            const li = document.createElement("li");
            li.textContent = `${user.name} (${user.email})`;
            usersList.appendChild(li);
        });
    } catch (_error) {
        usersList.innerHTML = "<li>Unable to load users from port 3006.</li>";
    }
}

registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();

    if (!name || !email) {
        showFeedback("Please provide both name and email.", "error");
        return;
    }

    try {
        // Step 1: Check if email already exists using Axios GET /users?email=...
        const checkResponse = await axios.get(API_URL, {
            params: { email: email }
        });

        if (checkResponse.data.length > 0) {
            showFeedback("Email already registered.", "error");
            return;
        }

        // Step 2: Otherwise submit registration using Axios POST
        await axios.post(API_URL, { name, email });
        showFeedback("User registered successfully!", "success");
        registerForm.reset();
        refreshUsersList();
    } catch (_error) {
        showFeedback("Request failed. Ensure JSON Server is running on port 3006.", "error");
    }
});

refreshUsersList();
