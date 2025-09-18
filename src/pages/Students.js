import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [studentData, setStudentData] = useState({
    name: "",
    email: "",
    class: "",
    phone: "",
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("auth-token");
      const response = await fetch("http://localhost:5000/admin/dashboard", {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await response.json();
      if (response.ok) setStudents(result.students);
    } catch (error) {
      console.error("Failed to load students:", error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: API call to save student
    setShowForm(false);
  };

  const handleDelete = (id) => {
    // TODO: API call for delete
    setStudents(students.filter((s) => s.id !== id));
  };

  const handleDownloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    XLSX.writeFile(workbook, "student_data.xlsx");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Page Header */}
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold flex items-center gap-2 mb-6">
          🎓 Manage Students
        </h1>

        {/* Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "✖ Cancel" : "➕ Add Student"}
          </button>
          <button
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow"
            onClick={handleDownloadExcel}
          >
            ⬇️ Download Excel
          </button>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">
              {studentData.id ? "✏️ Edit Student" : "➕ Add Student"}
            </h2>
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <input
                type="text"
                placeholder="Name"
                className="p-2 border rounded"
                value={studentData.name}
                onChange={(e) =>
                  setStudentData({ ...studentData, name: e.target.value })
                }
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="p-2 border rounded"
                value={studentData.email}
                onChange={(e) =>
                  setStudentData({ ...studentData, email: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Class"
                className="p-2 border rounded"
                value={studentData.class}
                onChange={(e) =>
                  setStudentData({ ...studentData, class: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Phone"
                className="p-2 border rounded"
                value={studentData.phone}
                onChange={(e) =>
                  setStudentData({ ...studentData, phone: e.target.value })
                }
              />
              <div className="col-span-1 md:col-span-2">
                <button
                  type="submit"
                  className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  💾 Save Student
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Students Table */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 border">#</th>
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Email</th>
                <th className="p-3 border">Class</th>
                <th className="p-3 border">Phone</th>
                <th className="p-3 border text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="p-3 border">{i + 1}</td>
                  <td className="p-3 border">{s.name}</td>
                  <td className="p-3 border">{s.email}</td>
                  <td className="p-3 border">{s.class}</td>
                  <td className="p-3 border">{s.phone}</td>
                  <td className="p-3 border text-center flex gap-2 justify-center">
                    <button
                      className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                      onClick={() => setStudentData(s)}
                    >
                      ✏️
                    </button>
                    <button
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      onClick={() => handleDelete(s.id)}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center p-4 text-gray-500 italic"
                  >
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Students;
