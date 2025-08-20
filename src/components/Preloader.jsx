import React from 'react'

function Preloader() {
  return (
    <div className='flex flex-row bg-amber-100 h-300'>
      <div className='basis-128'></div>
      <div className='basis-64 justify-center mt-60 p-5'>
        <img src='https://svemployee.com/wp-content/themes/elumine/assets/images/loader-1.gif'alt=''/>
        <h1>Welcome to The Secret Shelf</h1>
      </div>
      <div className='basis-128'></div>
    </div>
  )
}

export default Preloader
