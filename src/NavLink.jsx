import React from 'react'
import { Link } from 'react-router-dom'
import './App.css'

const NavLink = () => {
  return (
    <div>
      <Link className='nav-link-style' to="/">Home</Link>
      <Link className='nav-link-style' to="/show-books">ShowBooks</Link>
      <Link className='nav-link-style' to="/add-books">AddBooks</Link>
    </div>
  )
}

export default NavLink
