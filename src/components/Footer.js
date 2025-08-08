import React from 'react';

export default function Footer({ darkMode }) {
  return (
    <footer className={darkMode ? 'footer-dark' : 'footer-light'}>
      <p style={{ margin: 0, fontSize: '14px' }}>
        © {new Date().getFullYear()} TextLight | Created by <span>Abhinav. All rights reserved</span>
      </p>
    </footer>
  );
}
