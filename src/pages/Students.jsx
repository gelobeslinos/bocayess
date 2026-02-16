import React, { useEffect, useState } from 'react';
import StudentComponent from '../components/StudentComponent';
import { fetchStudents } from '../api/api';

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

  if (loading) return <p>Loading students...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Students List</h2>
      {students.map(student => (
        <StudentComponent
          key={student.id}
          name={student.name}
          course="Computer Science"
          year="2nd Year"
        />
      ))}
    </div>
  );
};

export default Students;
