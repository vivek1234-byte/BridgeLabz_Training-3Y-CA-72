/*
 * Q5 – College Timetable Viewer (Fetch + Dynamic Rendering)
 * Endpoint: http://localhost:3005/timetable?day=Monday
 */

const API_URL = "http://localhost:3005/timetable";
const weekdaySelect = document.getElementById("weekdaySelect");
const output = document.getElementById("timetableOutput");

function renderTimetable(classes) {
    output.innerHTML = "";

    if (!classes || classes.length === 0) {
        const emptyDiv = document.createElement("p");
        emptyDiv.className = "empty-msg";
        emptyDiv.textContent = "No classes today.";
        output.appendChild(emptyDiv);
        return;
    }

    const table = document.createElement("table");
    table.innerHTML = `
        <thead>
            <tr>
                <th>Subject Name</th>
                <th>Faculty</th>
                <th>Time</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");
    classes.forEach((item) => {
        const row = document.createElement("tr");

        const subjectCell = document.createElement("td");
        subjectCell.textContent = item.subject;

        const facultyCell = document.createElement("td");
        facultyCell.textContent = item.faculty;

        const timeCell = document.createElement("td");
        timeCell.textContent = item.time;

        row.append(subjectCell, facultyCell, timeCell);
        tbody.appendChild(row);
    });

    output.appendChild(table);
}

async function fetchTimetable(day) {
    output.innerHTML = "<p>Loading schedule...</p>";
    try {
        const response = await fetch(API_URL + "?day=" + encodeURIComponent(day));
        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }
        const classes = await response.json();
        renderTimetable(classes);
    } catch (_error) {
        output.innerHTML =
            '<p class="error-msg">Unable to connect to JSON Server on port 3005.</p>';
    }
}

weekdaySelect.addEventListener("change", () => {
    fetchTimetable(weekdaySelect.value);
});

fetchTimetable(weekdaySelect.value);
