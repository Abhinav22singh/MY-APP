import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(props) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="#">Textlight</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="/"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Contact
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="tel:+918789278459">
                    Phone ➡️ +91 8789278459
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item"
                    href={props.socialMedia}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIN
                  </a>
                </li>
                <li><hr className="dropdown-divider" /></li>
              </ul>
            </li>

          </ul>
        </div>
        <div className={`form-check form-switch text-${props.mode === 'light' ? 'dark' : 'light'}`}>
          <input className='form-check-input' onClick={props.toggleMode} type='checkbox' id="flexSwitchCheckDefault" />
          <lable className="form-check-lable" htmlfor="flexSwitchCheckDefault"> Enable Dark mode
          </lable>
        </div>
      </div>
    </nav>
  )
}
