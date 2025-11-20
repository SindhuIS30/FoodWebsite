import React from 'react';
import {NavLink} from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className='navbar'>
        <div className='navbar-logo'>🍜 Tastika</div>
        <div className="navbar-links">
              <NavLink to ="/"> Home </NavLink>
              <NavLink to ="/order"> Order </NavLink>
              <NavLink to ="/about"> About </NavLink>
              <NavLink to ="/profile"> Profile </NavLink>
        </div>

    </nav>
  )
}

export default Navbar
