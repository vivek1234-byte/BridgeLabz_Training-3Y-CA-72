import React, { useState } from "react";

function StudentForm({ initialStudent, onSubmitStudent, onCancel, isSubmitting }) {
    const isEditMode = Boolean(initialStudent);

    // Form state managed exclusively with useState (no useEffect)
    const [name, setName] = useState(initialStudent ? initialStudent.name : "");
    const [section, setSection] = useState(initialStudent ? initialStudent.section : "");
    const [marks, setMarks] = useState(initialStudent ? String(initialStudent.marks) : "");
    const [grade, setGrade] = useState(initialStudent ? initialStudent.grade : "");
    const [error, setError] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        const trimmedName = name.trim();
        const trimmedSection = section.trim().toUpperCase();
        const numericMarks = Number(marks);
        const trimmedGrade = grade.trim().toUpperCase();

        if (!trimmedName || !trimmedSection || marks === "" || !trimmedGrade) {
            setError("All fields (Name, Section, Marks, Grade) are required.");
            return;
        }
        if (Number.isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
            setError("Marks must be a number between 0 and 100.");
            return;
        }

        setError("");
        onSubmitStudent({
            name: trimmedName,
            section: trimmedSection,
            marks: numericMarks,
            grade: trimmedGrade
        });
    }

    return (
        <section className="card form-card">
            <h2>{isEditMode ? "Edit Student" : "Add New Student"}</h2>

            {error && <p className="error-banner">{error}</p>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="studentName">Name</label>
                    <input
                        id="studentName"
                        type="text"
                        placeholder="e.g., Aarav Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="studentSection">Section</label>
                    <input
                        id="studentSection"
                        type="text"
                        placeholder="e.g., A"
                        value={section}
                        onChange={(e) => setSection(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="studentMarks">Marks (0–100)</label>
                    <input
                        id="studentMarks"
                        type="number"
                        min="0"
                        max="100"
                        placeholder="e.g., 88"
                        value={marks}
                        onChange={(e) => setMarks(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="studentGrade">Grade</label>
                    <input
                        id="studentGrade"
                        type="text"
                        placeholder="e.g., A+"
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                    />
                </div>

                <div className="form-actions">
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isSubmitting}
                    >
                        {isSubmitting
                            ? "Saving..."
                            : isEditMode
                              ? "Save Changes"
                              : "Add Student"}
                    </button>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </section>
    );
}

export default StudentForm;
