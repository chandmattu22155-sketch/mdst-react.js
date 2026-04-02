import React from 'react'
import { Link } from 'react-router-dom'


function Main() {
  return (
    <div>
          <div className="flex flex-col md:flex-row items-center gap-5 text-center px-7 mt-16 md:space-x-4 space-y-4 md:space-y-0">
  
<div className="w-full md:w-3/5">
    <img  src="images/tv-image.webp" alt="tv" className="w-full rounded object-cover" img/>
  </div>

  <div className="w-full md:w-3/12">
    <img  src="images/paper-image.jpg" alt="paper" className="w-full rounded object-cover" img/>
  </div>

</div>
       
    </div>
  )
}

export default Main


