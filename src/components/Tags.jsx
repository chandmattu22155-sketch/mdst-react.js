import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faInstagram, faTiktok } from "@fortawesome/free-brands-svg-icons";

function Tags() {
  return (
    <div>
        <div className="px-6">
  
  <h3 className="text-lg md:text-xl font-semibold mb-2 mt-6 mx-5">
    JOIN THE WAITLIST: BE FIRST TO SHOP OUR MODEST COLLECTION WHEN WE LAUNCH.
  </h3>
  

    <div className="flex flex-col sm:flex-row py-6 m-4 items-center sm:items-start gap-4 flex-wrap">
  <input type="email" placeholder="Enter your email"
    className="w-full sm:w-2/5 px-4 py-3 border-2  border-gray-800 rounded focus:outline-none focus:ring-2 focus:ring-gray-600" />

  <button className="bg-gray-700 text-white font-bold px-4 sm:px-6 py-2 sm:py-3 rounded hover:bg-gray-800 transition-colors">
    Subscribe
  </button>

  <div className="flex gap-6 text-xl lg:ml-80 mt-4 ">
     <FontAwesomeIcon icon={faFacebook} />
      <FontAwesomeIcon icon={faInstagram} />
      <FontAwesomeIcon icon={faTiktok} />
  </div>
</div>

</div>
</div>
  )
}

export default Tags
