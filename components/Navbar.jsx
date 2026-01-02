"use client";

import React, { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link href="/" className="nav-logo">
          TechBlog
        </Link>

        {/* Hamburger Icon for Mobile */}
        <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
          <i className={isOpen ? "fas fa-times" : "fas fa-bars"}></i>
        </div>

        {/* Navigation Menu */}
        <ul className={isOpen ? "nav-menu active" : "nav-menu"}>
          <li>
            <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
          </li>
          <li>
            <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
          </li>
          <li>
            <Link href="/login" onClick={() => setIsOpen(false)}>Login</Link>
          </li>
          <li>
            <Link href="/register" onClick={() => setIsOpen(false)}>Register</Link>
          </li>
          <li>
            <Link href="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</Link>
          </li>
          <li>
            <Link href="/services" onClick={() => setIsOpen(false)}>Services</Link>
          </li>
          <li>
            <Link href="/portfolio" onClick={() => setIsOpen(false)}>Portfolio</Link>
          </li>
          <li>
            <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          </li>
          
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
