import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HeaderComponent from './components/HeaderComponent';
import Home from './pages/Home';
import Students from './pages/Students';
import './styles/App.css';


function App() {
  return (
    <Router>
      <HeaderComponent title="Student Info App" />
      <nav style={{ margin: '10px' }}>
        <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
        <Link to="/students">Students</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
      </Routes>
    </Router>
  );
}

export default App;
