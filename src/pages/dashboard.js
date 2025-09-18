import React, { useState,useEffect, useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { useNavigate } from "react-router-dom";
import * as XLSX from 'xlsx';
const Dashboard = () => {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const [studentData, setStudentData] = useState({
    name: '',
    age: '',
    course: '', class: '',
    email: '',
    phone: '',
    enrollmentDate: '',
    gender: '',
    address: ''
  });

  
  const [students, setStudents] = useState([]);
  const [studentCount, setStudentCount]= useState(0);
  const [errors, setErrors] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  // const [totalPages, setTotalPages] = useState(1);
  const [isAdmin , setIsAdmin] = useState(0);
  const [logs, setLogs] = useState([]);
  const navigate = useNavigate();
  const validate = () => {
    const newErrors = {};
    const phoneRegex = /^[0-9]{10}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!studentData.name.trim()) newErrors.name = 'Name is required';
    if (!studentData.age || studentData.age < 1 || studentData.age > 120) newErrors.age = 'Valid age is required (1-120)';
    if (!studentData.course.trim()) newErrors.course = 'Course is required';
    if (!studentData.class.trim()) newErrors.class = 'Class is required';

    if (!emailRegex.test(studentData.email)) newErrors.email = 'Invalid email address';
    if (!phoneRegex.test(studentData.phone)) newErrors.phone = 'Phone must be 10 digits';
    if (!studentData.enrollmentDate) newErrors.enrollmentDate = 'Enrollment date is required';
    if (!studentData.gender) newErrors.gender = 'Gender is required';
    if (!studentData.address.trim()) newErrors.address = 'Address is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  // Count Male, Female, Other
  const genderCount = students.reduce(
    (acc, student) => {
      if (student.gender === "Male") acc.male++;
      else if (student.gender === "Female") acc.female++;
      else acc.other++;
      return acc;
    },
    { male: 0, female: 0, other: 0 }
  );

  const genderData = [
    { name: "Male", value: genderCount.male },
    { name: "Female", value: genderCount.female },
    { name: "Other", value: genderCount.other }
  ];

  const COLORS = ["#0088FE", "#FF69B4", "#AAAAAA"];



  const handleDownloadExcel  = () => {
    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    XLSX.writeFile(workbook, "student_data.xlsx");
  };

  const handleChange = (e) => {
    setStudentData({
      ...studentData,
      [e.target.name]: e.target.value
    });
  };

  const handleEdit = (student) => {
    setStudentData(student); // Load student data into the form
    setShowForm(true);       // Open the form
  };
  
  const handleSubmit = async (e) => {
    console.log("iside")
    e.preventDefault();
    // if (!validate()) return;
  
    const token = localStorage.getItem('auth-token');
    console.log(token)
    const method = studentData.id ? 'PUT' : 'POST';
    console.log(method)
    const url = studentData.id
      ? `http://localhost:5000/admin/student/${studentData.id}`
      : `http://localhost:5000/admin/student`;
  
    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(studentData)
      });
  
      const result = await response.json();
  
      if (result.success) {
        alert(`✅ Student ${studentData.id ? 'Updated' : 'Added'} Successfully`);
        setStudentData({
          name: '',
          age: '',
          course: '',
          class: '',
          email: '',
          phone: '',
          enrollmentDate: '',
          gender: '',
          address: ''
        });
        setErrors({});
        setShowForm(false);
        fetchDashboardData(); // Refresh students list
      } else {
        alert('❌ Failed to save student');
      }
    } catch (error) {
      console.error('Error submitting student:', error);
      alert('❌ Server error');
    }
  };


  const fetchLogs = async () => {
    try {
      const token = localStorage.getItem("auth-token"); // 🔑 JWT saved on login
      const logs = isAdmin === 1 ? 'getLogs' : '/userLog';
      const api = isAdmin === 1 ? 'admin' :'users';
      const res = await fetch(`http://localhost:5000/${api}/${logs}`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      const data = await res.json();

      if (res.ok) {
        setLogs(data.logs);
      } else {
        console.error("Error fetching logs:", data.message);
      }
    } catch (err) {
      console.error("Error fetching logs:", err);
    } finally {
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
  
    try {
      const token = localStorage.getItem('auth-token');
  
      const response = await fetch(`http://localhost:5000/admin/deleteStudent/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
  
      const result = await response.json();
  
      if (response.ok) {
        alert('✅ Student deleted successfully!');
        fetchDashboardData(); // Refresh the list
      } else {
        alert(`❌ Failed to delete student: ${result.message}`);
      }
    } catch (error) {
      console.error('Error deleting student:', error);
      alert('❌ Error connecting to server');
    }
  };
  

  useEffect(() => {
    fetchDashboardData();
    fetchLogs();
    setCurrentPage(1);
    const admin = localStorage.getItem('admin');
    if(admin == 1){
      setIsAdmin(1);
    }else{
      setIsAdmin(0);
    }
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch('http://localhost:5000/admin/dashboard', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const result = await response.json();

      if (response.ok) {
        setStudents(result.students);
        setStudentCount(result.studentCount);
        setCurrentPage(result.currentPage);
        // setTotalPages(result.totalPages);
      } else {
        console.error('Dashboard error:', result.message);
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    }
  };


  const handleLogout = () => {
    const confirmLogout = window.confirm('Are you sure you want to log out?');
    if (confirmLogout) {
      localStorage.removeItem('auth-token');
      localStorage.removeItem('admin');
      window.location.href = '/'; // Or use navigation if using React Router
    }
  };

const studentsPerPage = 5;

const filtered = students.filter((s) => {
  if (!searchTerm) return true;
  return (
    (s.name && s.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (s.email && s.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );
});

const safePage = currentPage || 1;
const indexOfLastStudent = safePage * studentsPerPage;
const indexOfFirstStudent = Math.max(0, indexOfLastStudent - studentsPerPage);
const currentStudents = filtered.slice(indexOfFirstStudent, indexOfLastStudent);
const totalPages = Math.ceil(filtered.length / studentsPerPage);
const goToPage = (page) => {
  if (!page || page < 1 || page > totalPages) return;
  setCurrentPage(page);
};


  return (
    <div style={styles.container}>
      <div style={styles.header}>
  <h1 style={styles.heading}>📚 Student Management Dashboard</h1>
  <button style={styles.logoutButton} onClick={handleLogout}>🚪 Logout</button>
</div>

      <div style={styles.cards}>
        <div style={styles.card}>
          <h2>👩‍🎓 Students</h2>
          <p>{studentCount}</p>
        </div>
        <div style={styles.card}>
          <h2>📘 Courses</h2>
          <p>12</p>
        </div>
        <div style={styles.card}>
          <h2>👨‍🏫 Teachers</h2>
          <p>10</p>
        </div>
      </div>

      <div style={styles.section}>
  <h3>📊 Gender Distribution</h3>
  {students.length === 0 ? (
    <p>No data to display</p>
  ) : (
    <div style={{ display: "flex", justifyContent: "center", gap: "50px" }}>
      {/* Pie Chart */}
      <PieChart width={300} height={250}>
        <Pie
          data={genderData}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          dataKey="value"
          label
        >
          {genderData.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  )}
</div>

{isAdmin === 1 && 
      <button style={styles.button} onClick={() => setShowForm(!showForm)}>
        {showForm ? '✖ Cancel' : '➕ Add Student'}
</button> }

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.form}>
          <h3>📝 Add Student Details</h3>

          <input name="name" placeholder="Full Name" value={studentData.name} onChange={handleChange} style={styles.input} />
          {errors.name && <p style={styles.error}>{errors.name}</p>}

          <input type="number" name="age" placeholder="Age" value={studentData.age} onChange={handleChange} style={styles.input} />
          {errors.age && <p style={styles.error}>{errors.age}</p>}

          <input name="class" placeholder="class" value={studentData.class} onChange={handleChange} style={styles.input} />
          {errors.class && <p style={styles.error}>{errors.class}</p>}

          <input type="email" name="email" placeholder="Email" value={studentData.email} onChange={handleChange} style={styles.input} />
          {errors.email && <p style={styles.error}>{errors.email}</p>}

          <input name="phone" placeholder="Phone Number" value={studentData.phone} onChange={handleChange} style={styles.input} />
          {errors.phone && <p style={styles.error}>{errors.phone}</p>}

          <input type="date" name="enrollmentDate" value={studentData.enrollmentDate} onChange={handleChange} style={styles.input} />
          {errors.enrollmentDate && <p style={styles.error}>{errors.enrollmentDate}</p>}

          <select name="gender" value={studentData.gender} onChange={handleChange} style={styles.input}>
            <option value="">Select Gender</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <p style={styles.error}>{errors.gender}</p>}

          <textarea name="address" placeholder="Address" value={studentData.address} onChange={handleChange} style={styles.input} rows="3" />
          {errors.address && <p style={styles.error}>{errors.address}</p>}

          <button type="submit" style={styles.submitButton}>✅ Submit</button>
        </form>
      )}
<div style={styles.section}>
  <h3>📋 Recent Activity</h3>

  {logs.length === 0 ? (
    <p>No recent activity to show.</p>
  ) : (
    <div style={styles.tableWrapper}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>#</th>
            <th style={styles.th}>Action</th>
            <th style={styles.th}>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {logs.slice(0, 5).map((log, index) => ( // 👈 show only latest 5
            <tr key={log.id}>
              <td style={styles.td}>{index + 1}</td>
              <td style={styles.td}>{log.action}</td>
              <td style={styles.td}>
                {new Date(log.timestamp).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</div>

      <div style={styles.section}>
      <div style={styles.tableControls}>
  <input
    type="text"
    placeholder="🔍 Search by name or email"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    style={styles.searchInput}
  />

  <button onClick={handleDownloadExcel} style={styles.downloadButton}>
    ⬇️ Download Excel
  </button>
</div>

<h3 style={styles.tableTitle}>📋 Students</h3>

{currentStudents.length === 0 ? (
  <p>No student found!</p>
) : (
  <>
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>#</th>
          <th style={styles.th}>Name</th>
          <th style={styles.th}>Class</th>
          <th style={styles.th}>Email</th>
          <th style={styles.th}>Phone</th>
          <th style={styles.th}>DOJ</th>
          {isAdmin === 1 && <th style={styles.th}>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {currentStudents.map((student, index) => (
          <tr key={student.id}>
            <td style={styles.td}>{indexOfFirstStudent + index + 1}</td>
            <td style={styles.td}>{student.name}</td>
            <td style={styles.td}>{student.class}</td>
            <td style={styles.td}>{student.email}</td>
            <td style={styles.td}>{student.phone}</td>
            <td style={styles.td}>{student.enrollmentDate}</td>
            {isAdmin === 1 && (
              <td style={styles.td}>
                <button onClick={() => handleEdit(student)} style={styles.iconButton}>
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete(student.id)}
                  style={{ ...styles.iconButton, color: "red" }}
                >
                  🗑️
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>

<div style={styles.pagination}>
  <button
    onClick={() => goToPage(safePage - 1)}
    disabled={safePage === 1}
  >
    ⬅️ Prev
  </button>

  <span style={{ margin: "0 10px" }}>
    Page {safePage} of {totalPages}
  </span>

  <button
    onClick={() => goToPage(safePage + 1)}
    disabled={safePage === totalPages}
  >
    Next ➡️
  </button>
</div>

  </>
)}


</div>

    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f4f6f8',
    minHeight: '100vh'
  },
  heading: {
    fontSize: '28px',
    color: '#333',
    marginBottom: '30px'
  },
  cards: {
    display: 'flex',
    gap: '20px',
    marginBottom: '30px'
  },
  card: {
    flex: '1',
    background: '#fff',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
    textAlign: 'center'
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#4facfe',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    marginBottom: '20px'
  },
  form: {
    background: '#fff',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
    marginBottom: '30px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    // maxWidth: '500px'
  },
  input: {
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    fontSize: '16px'
  },
  submitButton: {
    padding: '10px 20px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px'
  },
  error: {
    color: 'red',
    fontSize: '14px',
    margin: '0 0 10px 0'
  },
  section: {
    marginTop: '40px',
    background: '#fff',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
  },
  tableTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '15px',
    color: '#005792'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginBottom: '20px',
    backgroundColor: '#fff',
    borderRadius: '6px',
    overflow: 'hidden',
    boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
  },
  th: {
    padding: '12px',
    backgroundColor: '#f5f7fa',
    textAlign: 'left',
    fontWeight: '600',
    color: '#333',
    borderBottom: '1px solid #ddd'
  },
  td: {
    padding: '12px',
    borderBottom: '1px solid #eee',
    color: '#555'
  },
  pagination: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  pageButton: {
    padding: '8px 14px',
    fontSize: '14px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background 0.3s'
  },
  pageInfo: {
    fontSize: '15px',
    color: '#333'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  },
  
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  },
  
  logoutButton: {
    padding: '8px 14px',
    backgroundColor: '#ff4d4f',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
  },
  logoutButtonHover: {
    backgroundColor: '#d9363e'
  },
  tableControls: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
  },
  
  searchInput: {
    padding: '8px 12px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    width: '250px',
    fontSize: '14px',
  },
  
  downloadButton: {
    padding: '8px 14px',
    backgroundColor: '#4CAF50',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
  }
  
  
  
  
};

export default Dashboard;
