import React, { useState } from "react";

function StudentList({
    students,
    isLoading,
    hasLoaded,
    onLoadStudents,
    onAddClick,
    onEditClick,
    onDeleteClick,
    onViewDetails
}) {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortField, setSortField] = useState("name");

    // Client-side filter & sort using only useState
    const filteredStudents = students
        .filter((student) => {
            const q = searchTerm.trim().toLowerCase();
            if (!q) return true;
            return (
                student.name.toLowerCase().includes(q) ||
                student.section.toLowerCase().includes(q) ||
                student.grade.toLowerCase().includes(q)
            );
        })
        .slice()
        .sort((a, b) => {
            if (sortField === "marks") {
                return Number(b.marks) - Number(a.marks);
            }
            return String(a[sortField]).localeCompare(String(b[sortField]));
        });

    return (
        <section className="card">
            <div className="toolbar">
                <div className="toolbar-buttons">
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={onLoadStudents}
                        disabled={isLoading}
                    >
                        {isLoading ? "Loading..." : "Load Students"}
                    </button>
                    <button
                        type="button"
                        className="btn btn-success"
                        onClick={onAddClick}
                    >
                        Add Student
                    </button>
                </div>

                <div className="toolbar-filters">
                    <input
                        type="text"
                        placeholder="Search by name, section, grade..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <select
                        value={sortField}
                        onChange={(e) => setSortField(e.target.value)}
                        aria-label="Sort students"
                    >
                        <option value="name">Sort: Name</option>
                        <option value="marks">Sort: Marks (High-Low)</option>
                        <option value="section">Sort: Section</option>
                    </select>
                </div>
            </div>

            {!hasLoaded && students.length === 0 ? (
                <p className="empty-state">
                    Click <strong>Load Students</strong> to fetch student records from JSON Server.
                </p>
            ) : filteredStudents.length === 0 ? (
                <p className="empty-state">No matching student records found.</p>
            ) : (
                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Section</th>
                                <th>Marks</th>
                                <th>Grade</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStudents.map((student) => (
                                <tr key={student.id}>
                                    <td>{student.name}</td>
                                    <td>{student.section}</td>
                                    <td>{student.marks}</td>
                                    <td>
                                        <span className="grade-badge">{student.grade}</span>
                                    </td>
                                    <td className="action-cell">
                                        <button
                                            type="button"
                                            className="btn btn-info"
                                            onClick={() => onViewDetails(student)}
                                        >
                                            View Details
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-warning"
                                            onClick={() => onEditClick(student)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-danger"
                                            onClick={() => onDeleteClick(student.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}

export default StudentList;
