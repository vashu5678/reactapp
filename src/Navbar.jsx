import React from 'react'
import { Link } from 'react-router-dom'
function Navbar() {

  return (
    <div>
        <Link to={"/"}>Home</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/user"}>User</Link>
    </div>
  )
}

export default Navbar