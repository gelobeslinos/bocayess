import React, { useState } from 'react';

const StudentComponent = ({ name, course, year }) => {
  const [showInfo, setShowInfo] = useState(true);

  return (
    <div className="student-card">
      <h2>{name}</h2>
      {showInfo && (
        <p>
          Course: {course} <br /> Year: {year}
        </p>
      )}
      <button onClick={() => setShowInfo(!showInfo)}>
        {showInfo ? 'Hide Info' : 'Show Info'}
      </button>
    </div>
  );
};

export default StudentComponent;
