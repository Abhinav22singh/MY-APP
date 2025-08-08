import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Text from './components/Text';
import Alerts from './components/Alerts';
import About from './components/About';
import Footer from './components/Footer';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 1500);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#145da0';
      document.body.classList.add('dark-mode');
      showAlert("Dark mode has been enabled", "success");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      document.body.classList.remove('dark-mode');
      showAlert("Dark mode has been disabled", "success");
    }
  };

  return (
    <Router>
      <div className="App">
        <Navbar 
          socialMedia="https://www.linkedin.com/in/abhinav-159452351/" 
          mode={mode} 
          toggleMode={toggleMode} 
        />
        <Alerts alert={alert} />
        <div className="content container">
          <Routes>
            <Route exact path="/about" element={<About mode={mode} showAlert={showAlert} />} />
            <Route exact path="/" element={<Text showAlert={showAlert} heading="Enter your text here" mode={mode} />} />
          </Routes>
        </div>
        <Footer darkMode={mode === 'dark'} />
      </div>
    </Router>
  );
}

export default App;
