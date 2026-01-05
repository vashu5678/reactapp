import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function About() {
  return (
    <div>
      <h1> This is page which will tell me about my-self</h1>
      <Link to={'per'}>Personal</Link>
      <Link to={'pro'}>Professional</Link>
      <Outlet/>
    </div>
  )
}

export default About