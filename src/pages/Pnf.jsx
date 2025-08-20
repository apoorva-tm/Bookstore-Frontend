import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div>
    <div className="flex">
      <div className='basis-100'></div>
      <div className="w-100 text-center mt-10">
        <img src="https://cdnl.iconscout.com/lottie/premium/thumb/404-error-page-animation-download-in-lottie-json-gif-static-svg-file-formats--not-found-web-the-ultimate-pack-design-development-animations-3299960.gif"alt="" />
      <Link to={'/allBooks'}>
      <button className='bg-amber-950 text-amber-100 p-3 rounded-2xl '>Buy Books</button>
       </Link>
      </div>
      <div className='basis-100'></div>
    </div>
    </div>
  )
}

export default Pnf
