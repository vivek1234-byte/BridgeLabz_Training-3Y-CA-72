import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
    getAllStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "./services/studentService";
import "./App.css";

function App() {
    const [students, setStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [mode, setMode] = useState("list"); // "list" | "form" | "details"
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [hasLoaded, setHasLoaded] = useState(false);

    // Fetch all students only when the user clicks "Load Students"
    async function handleLoadStudents() {
        setIsLoading(true);
        try {
            const data = await getAllStudents();
            setStudents(data);
            setHasLoaded(true);
        } catch (error) {
            alert("Could not load students. Make sure JSON Server is running on port 5000.\n" + error.message);
        } finally {
            setIsLoading(false);
        }
    }

    function handleOpenAddForm() {
        setSelectedStudent(null);
        setMode("form");
    }

    function handleOpenEditForm(student) {
        setSelectedStudent(student);
        setMode("form");
    }

    function handleViewDetails(student) {
        setSelectedStudent(student);
        setMode("details");
    }

    async function handleSubmitStudent(formData) {
        setIsSubmitting(true);
        try {
            if (selectedStudent) {
                await updateStudent(selectedStudent.id, formData);
                alert("Student updated successfully! Click 'Load Students' to refresh the list.");
            } else {
                await addStudent(formData);
                alert("Student added successfully! Click 'Load Students' to refresh the list.");
            }
            setSelectedStudent(null);
            setMode("list");
        } catch (error) {
            alert("Error saving student: " + error.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    async function handleDeleteStudent(id) {
        try {
            await deleteStudent(id);
            alert("Student deleted successfully! Click 'Load Students' to refresh the list.");
        } catch (error) {
            alert("Error deleting student: " + error.message);
        }
    }

    function handleCancelOrBack() {
        setSelectedStudent(null);
        setMode("list");
    }

    return (
        <div className="app-shell">
            <header className="app-header">
                <h1>Student Result Management</h1>
                <p>React CRUD application powered by useState, Fetch API, and JSON Server (Port 5000)</p>
            </header>

            <main>
                {mode === "list" && (
                    <StudentList
                        students={students}
                        isLoading={isLoading}
                        hasLoaded={hasLoaded}
                        onLoadStudents={handleLoadStudents}
                        onAddClick={handleOpenAddForm}
                        onEditClick={handleOpenEditForm}
                        onDeleteClick={handleDeleteStudent}
                        onViewDetails={handleViewDetails}
                    />
                )}

                {mode === "form" && (
                    <StudentForm
                        key={selectedStudent ? selectedStudent.id : "new"}
                        initialStudent={selectedStudent}
                        onSubmitStudent={handleSubmitStudent}
                        onCancel={handleCancelOrBack}
                        isSubmitting={isSubmitting}
                    />
                )}

                {mode === "details" && (
                    <StudentDetails
                        student={selectedStudent}
                        onBack={handleCancelOrBack}
                    />
                )}
            </main>
        </div>
    );
}

export default App;
