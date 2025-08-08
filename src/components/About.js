import React from 'react';
import aboutImage from '../editor/apple-touch-icon.png';

export default function About({ mode }) {

  const myStyle = {
    color: mode === 'dark' ? '#ffffff' : '#042743',
    backgroundColor: mode === 'dark' ? '#042743' : '#ffffff',
    border: `1px solid ${mode === 'dark' ? '#ffffff' : '#042743'}`,
    padding: '20px',
    borderRadius: '8px',
    transition: 'all 0.3s ease-in-out',
    textAlign: 'center' // Center all content
  };

  const imgStyle = {
    width: '120px',
    height: 'auto',
    marginBottom: '15px'
  };

  return (
    <div className="container my-4" style={myStyle}>
     
      <img src={aboutImage} alt="About TEXTLIGHT" style={imgStyle} />
      
      <h1 className="mb-3">About TEXTLIGHT</h1>
      
      <p>
        TextLight is a fast, user-friendly text editor with powerful tools 
        for formatting, cleaning, and previewing text in real-time, 
        supporting both dark and light themes for comfortable writing.
      </p>

      <h3>Features:</h3>
      <ul style={{ textAlign: 'left', display: 'inline-block' }}>
        <li><strong>Convert to UPPERCASE:</strong> Instantly change all your text to capital letters.</li>
        <li><strong>Convert to lowercase:</strong> Transform all your text to lowercase.</li>
        <li><strong>Undo:</strong> Revert your text to its previous state.</li>
        <li><strong>Clear Text:</strong> Remove all text instantly.</li>
        <li><strong>Remove Extra Spaces:</strong> Clean up multiple spaces automatically.</li>
        <li><strong>Real-Time Statistics:</strong> See word count, character count, and preview.</li>
      </ul>

      <h3>FEEDBACK</h3>
<ul className="contact-list" style={{ textAlign: 'left', display: 'inline-block' }}>
  <li>
    <strong>Email:</strong>{' '}
    <a
      href="https://mail.google.com/mail/?view=cm&fs=1&to=abhiabhinav2205@gmail.com"
      target="_blank"
      rel="noopener noreferrer"
    >
      abhiabhinav2205@gmail.com
    </a>
  </li>
</ul>
    </div>
  );
}
