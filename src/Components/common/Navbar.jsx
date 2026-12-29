import React from 'react'

const Navbar = () => {
  return (
    <header className='flex justify-between items-center px-20 py-4'>
      {/* left part */}
      <div className='flex items-center gap-4'>
        <div>
          <img className="h-14 w-14" src="/logo.jpeg" alt="Clove Trip Logo" />
        </div>
        <span className='text-3xl font-semibold '>Clove Trip</span>
      </div>
      {/* right part */}
      <div className='flex gap-20 items-center '>
        <nav className='space-x-10 text-lg [&>a]:hover:text-purple-500 [&>a]:hover:font-semibold'>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>

        <button className='border px-10 py-1 bg-purple-500 text-white text-lg font-semibold rounded hover:bg-purple-700 hover:cursor-pointer'>Login</button>




      </div>
    </header>




  )
}

export default Navbar