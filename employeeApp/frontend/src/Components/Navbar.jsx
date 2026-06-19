import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className='bg-blue-500 text-white p-4 flex justify-between'>
        <h1 className='text-2xl font-bold' >EmployeeApp</h1>
        <div>
            <a href="/">View</a>
            <a href="/a">Add</a>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
