import React from 'react'
import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { BiLogOutCircle } from "react-icons/bi";
import { Link } from 'react-router-dom';
function AdminHeader() {
  return (
    <div  >
     <Navbar fluid rounded className='!bg-amber-950 fixed top-0 left-0 w-full '>
                 <NavbarBrand href="https://flowbite-react.com">
                   <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFBPRgNCnJhdqGvDVEKxgliT4aeiAWHuDpOQ&s" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
                   <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">The Secret Shelf</span>
                 </NavbarBrand>
                 <div className="flex md:order-2">
                  <Link to={'/login'}>
                   <Button className='p-5 text-xl !bg-amber-100 text-amber-950'>Logout<BiLogOutCircle   className='text-4xl ms-3'/></Button>
                  </Link>
                   <NavbarToggle />
                 </div>
                
               </Navbar>
               <marquee behaviour="" direction="left" className="mt-15 bg-amber-100 pt-4 pb-3 mb-0">
Welcome, Admin! you're all set to manage and monitor the system let's get to work!
               </marquee>
       </div>
    
  )
}

export default AdminHeader
