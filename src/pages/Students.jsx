import React, { useEffect, useState } from 'react';
import StudentComponent from '../components/StudentComponent';
import { fetchStudents } from '../api/api';
import './Students.css';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStudents()
      .then(data => {
        setStudents(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="loading">Loading students...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <div className="students-container">
      <h2>Students List</h2>
      <div className="students-grid">
        {students.map(student => (
          <StudentComponent
            key={student.id}
            name={student.name}
            course="Computer Science"
            year="2nd Year"
          />
        ))}
      </div>
    </div>
  );
};

export default Students;
