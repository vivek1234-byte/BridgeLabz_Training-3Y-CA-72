// Handles all Fetch API CRUD calls to JSON Server (port 5000)

const BASE_URL = "http://localhost:5000/students";

export async function getAllStudents() {
    const response = await fetch(BASE_URL);
    if (!response.ok) {
        throw new Error("Failed to fetch students (HTTP " + response.status + ")");
    }
    return response.json();
}

export async function addStudent(studentData) {
    const response = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentData)
    });
    if (!response.ok) {
        throw new Error("Failed to add student (HTTP " + response.status + ")");
    }
    return response.json();
}

export async function updateStudent(id, studentData) {
    const response = await fetch(`${BASE_URL}/${encodeURIComponent(id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentData)
    });
    if (!response.ok) {
        throw new Error("Failed to update student (HTTP " + response.status + ")");
    }
    return response.json();
}

export async function deleteStudent(id) {
    const response = await fetch(`${BASE_URL}/${encodeURIComponent(id)}`, {
        method: "DELETE"
    });
    if (!response.ok) {
        throw new Error("Failed to delete student (HTTP " + response.status + ")");
    }
    return true;
}
