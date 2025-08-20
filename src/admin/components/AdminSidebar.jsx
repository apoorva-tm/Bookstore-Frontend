import React from 'react'
import { IoHomeOutline } from "react-icons/io5";
import { SiBookstack } from "react-icons/si";
import { FaBagShopping } from "react-icons/fa6";
import { IoSettings } from "react-icons/io5";
import { Link } from 'react-router-dom';





function AdminSidebar() {
  return (
    <>
    <div className='flex  flex-col w-60 h-500 bg-amber-950 justify-center p-5'>
    <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3Jxz_fHODJgUioRPNqlnVqqkYGCCzrfLEJw&s'  className="rounded-full w-47 h-40 object-cover" alt=''/>
    <h1 className='text-amber-50 text-4xl text-center my-3'>Admin</h1>
    <ul className='text-center m-3'>
     <Link to={'/adminhome'}>
      <li className='border-0 hover:border-2 rounded bg-amber-900 hover:bg-amber-100 shadow-2xl flex text-2xl my-3 py-2'><IoHomeOutline className='text-3xl mx-3' />Home</li>
     </Link>
      
      <Link to={'/adminbooks'}>
            <li className='border-0 hover:border-2 rounded bg-amber-900 hover:bg-amber-100 shadow-2xl flex text-2xl my-3 py-2'><SiBookstack className='text-3xl mx-3'/>Books</li>
           
           </Link>
           <Link to={'/admincareers'}>
             <li className='border-0 hover:border-2 rounded bg-amber-900 hover:bg-amber-100 shadow-2xl flex text-2xl my-3 py-2'><FaBagShopping  className='text-3xl mx-3'/>Careers</li>
             </Link>
             
              <Link to={'/adminsettings'}>
             <li className='border-0 hover:border-2 rounded bg-amber-900 hover:bg-amber-100 shadow-2xl flex text-2xl my-3 py-2'><IoSettings  className='text-3xl mx-2'/>Settings</li>
 </Link>
    </ul>
    </div>
    </>
  )
}

export default AdminSidebar
