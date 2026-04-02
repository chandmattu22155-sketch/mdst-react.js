import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div>
      
      <div className='flex  justify-center items-center mt-4'>
        <img className='h-20' src="/images/logo-image.webp" alt="logo" />
      </div>

      <div className='flex underline gap-6 justify-center items-center mt-6 font-semibold text-lg '>
        <Link to="/">  
          HOME
        </Link> 
        <Link to="/about">
        ABOUT US
        </Link>

      </div>


    </div>
  )
}

export default Header
    

