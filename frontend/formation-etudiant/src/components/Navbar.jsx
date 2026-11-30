import React, { useState } from 'react';
import Modal from './Modal';
import InputForm from './InputForm';
import { NavLink, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); 
  const [user, setUser] = useState(() => {
  const savedUser = localStorage.getItem("user");
  return savedUser ? JSON.parse(savedUser) : null;
   });

  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("token") && user)
  const isAdmin = user?.role === "admin"

  const handleAuthClick = () => {
    setMenuOpen(false);
    if (isLoggedIn) {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      setUser(null)
      navigate("/")
    } else {
      setIsOpen(true)
    }
  };

  const handleProtectedClick = (e) => {
    setMenuOpen(false);
    if (!isLoggedIn) {
      e.preventDefault();
      setIsOpen(true);
    }
  };

  return (
    <header className="sticky-top">
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3">
    <div className="container">
          <NavLink to="/FormationDetail" className="navbar-brand fw-bold text-primary fs-4"
            onClick={handleProtectedClick}>FormationEtudiant</NavLink>
          <button className="navbar-toggler" type="button" aria-label="Toggle navigation"
            onClick={() => setMenuOpen((prev) => !prev)}>
          <span className="navbar-toggler-icon"></span>
          </button>
    <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3 mt-3 mt-lg-0">
    <li className="nav-item">
    <NavLink to="/" end className={({ isActive }) => `nav-link fw-medium ${isActive ? "active text-primary fw-semibold" : ""}`}
          onClick={() => setMenuOpen(false)}>Home</NavLink>
    </li>
    {isLoggedIn && isAdmin && (
  <>
     <li className="nav-item">
      <NavLink to="/admin/dashboard" className={({ isActive }) => `nav-link fw-medium ${isActive ? "active text-primary fw-semibold" : ""}`}
        onClick={() => setMenuOpen(false)}> Gestion Formations</NavLink>
      </li>
      <li className="nav-item">
      <NavLink to="/admin/students" className={({ isActive }) => `nav-link fw-medium ${isActive ? "active text-primary fw-semibold" : ""}`}
       onClick={() => setMenuOpen(false)}> Gestion Étudiants</NavLink>
      </li>
    </>
        )}
        {(!isLoggedIn || !isAdmin) && (
        <>
          <li className="nav-item">
          <NavLink to="/FormationDetail" className={({ isActive }) => `nav-link fw-medium ${isActive ? "active text-primary fw-semibold" : ""}`}
           onClick={handleProtectedClick} > Formations </NavLink>
          </li>
        <li className="nav-item">
        <NavLink to="/contact" className={({ isActive }) => `nav-link fw-medium ${isActive ? "active text-primary fw-semibold" : ""}`}
          onClick={handleProtectedClick}> Contact </NavLink>
          </li>
      </>
          )}
        <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
        <button onClick={handleAuthClick} className={`btn fw-semibold px-4 ${ isLoggedIn ? "btn-outline-danger" : "btn-primary"}`}>
        {isLoggedIn ? "Logout" : "Login"}
        </button>
        </li>
        </ul>
        </div>
        </div>
        </nav>
        
      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
        <InputForm setIsOpen={() => { setIsOpen(false);
          const updatedUser = localStorage.getItem("user");
          setUser(updatedUser ? JSON.parse(updatedUser) : null);
          }}/>
        </Modal>
      )}
    </header>
  );
}
