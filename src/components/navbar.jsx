import { useState } from "react";4
export default function Navbar(){
  const [darkMode, setDarkMode]=useState(false);
  const [language, setLanguage]=useState("EN");
  const toggleDarkMode = () => setDarkMode(!darkMode);
  const toggleLanguage =() => setLanguage(language=== "EN" ? "AR" :"EN")
  return (
    <nav className={`navbar navbar-expand-lg ${ darkMode? "bg-dark navbar-dark" : "bg-light navbar-light"
      }shadow-sm`}>
       <div className="container">
    {/* Logo */}
    <a className="navbar-brand fw-bold fs-4" href="#">
      🌐 AiVerse
    </a>

    {/* Mobile toggle button */}
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
      aria-controls="navbarNav"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Links */}
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav mx-auto">
        <li className="nav-item">
          <a className="nav-link" href="#">Explore Databases</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">AI Tools</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Learn</a>
        </li>
      </ul>

      {/* Right side buttons */}
      <div className="d-flex align-items-center gap-2">
        <button className="btn btn-outline-primary btn-sm">Sign up</button>
        <button className="btn btn-primary btn-sm">Log in</button>
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={() => {}}
        >
          English
        </button>
        <button
          className="btn btn-outline-warning btn-sm"
          onClick={() => {}}
        >
          ☀️
        </button>
      </div>
    </div>
  </div>
    </nav>
  )
}