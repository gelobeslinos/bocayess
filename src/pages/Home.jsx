import React from 'react';
import './Home.css'; // We'll create this CSS file next

const Home = () => {
  return (
    <div className="home-container">
      <h2>Welcome to the Student Info App!</h2>
      <div className="student-info">
        <p><strong>Name:</strong> Melvern M. Bocayes</p>
        <p><strong>Course:</strong> 4itE</p>
        <p><strong>Class:</strong> ITEW6</p>
      </div>
      <p>This app allows you to view and manage student information, including names, courses, and year levels. You can also fetch data from an API to display additional student records.</p>
    </div>
  );
};

export default Home;
