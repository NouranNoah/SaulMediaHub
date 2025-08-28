import React, { useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'

export default function Navbar({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  


  return (
    <div className={`navbarSection ${darkMode ? "dark-mode" : ""}`}>
      <img src={logo} alt="img-logo" />


      <ul className={isOpen ? "nav-links open" : "nav-links"}>
        <li><a href="#Home">Home</a></li>
        <li><a href="#about">About Us</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#blog">Blog</a></li>
        <li><a href="#contact">Contact Us</a></li>
      </ul>
      
  
      <div className='iconsNav'>
        <i className={`dark ${!darkMode? "fa-solid fa-moon ": "fa-solid fa-sun"} `}
        onClick={() => setDarkMode(!darkMode)}
        ></i>
        
        <i 
        className="fa-solid fa-bars bars-icon" 
        onClick={() => setIsOpen(!isOpen)}
        ></i>
      </div>
    </div>
  )
}
