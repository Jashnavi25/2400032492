// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';

function Home() {
  return (
    <div className="page">
      <h1>Home Page</h1>
      <p>Welcome to our React app with Router navigation!</p>
    </div>
  );
}

function Courses() {
  return (
    <div className="page">
      <h1>Courses Page</h1>
      <p>Explore our available courses here.</p>
    </div>
  );
}

function Contact() {
  return (
    <div className="page">
      <h1>Contact Page</h1>
      <p>Get in touch with us at contact@example.com</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <nav>
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
          Home
        </NavLink>
        <NavLink to="/courses" className={({ isActive }) => isActive ? 'active' : ''}>
          Courses
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>
          Contact
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;