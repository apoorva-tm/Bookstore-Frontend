import React, { useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { Label, Textarea, TextInput } from "flowbite-react";
import { HiMail } from "react-icons/hi";
import { Button } from "flowbite-react";
import { getAdminDetailsAPI, UpdateAdminAPI } from '../../services/allAPIs';
import { useEffect } from 'react';

function AdminSettings() {
  const [adminDetails,setAdminDetails]=useState( {
    username:"",
    password:"",
    Cpassword:"",
    profile:""
  })
  const [token,setToken]=useState()
const [preview,setPreview]=useState("")
  const handleFile=(e)=>{
    setAdminDetails({...adminDetails,profile:e.target.files[0]})
    console.log(adminDetails.profile);
    // obj to url conversion
     const url = URL.createObjectURL(e.target.files[0])
        console.log(url);
        setPreview(url)
        console.log(preview);
        setAdminDetails({...adminDetails,profile:url})
}

  const handleReset=()=>{
        setAdminDetails({
                   username:"",
                   password:"",
                   Cpassword:"",
                   profile:""
        })
        setPreview("")
       
    }
const handleProfileUpdate =async()=>{
    console.log(adminDetails);
    const {username,password,Cpassword,profile} =adminDetails
    
      if(password!==Cpassword){
        alert("Password Mismatched")
      }
      else{
        const reqHeader ={
          Authorization: `Bearer ${token}`
        }
        const reqBody =new FormData()
        for(let key in adminDetails){
          reqBody.append(key,adminDetails[key])
        }
         try{
                       const result = await UpdateAdminAPI(reqBody,reqHeader)
                       console.log(result);   
       setAdminDetails(result.data)
       handleGetAdminDetails(token)
       alert("Updated Successfully")
                      
                   }
                   catch(err){
                       console.log(err);
                       
                   }
      }
    
  }

  const handleGetAdminDetails=async(token)=>{
 console.log("get admin details");
   console.log(token);
   //create req header includes token
 const reqHeader = {
        Authorization: `Bearer ${token}`
      }
   
    try {
     //api call
      const result = await getAdminDetailsAPI(reqHeader)
      console.log(result);
      setAdminDetails(result.data[0])
      console.log(adminDetails);
      
    } catch (err) {
      console.log(err);
    }
  }
  useEffect(()=>{ 
     setToken(sessionStorage.getItem("token")) 
     if(token){
      handleGetAdminDetails(token)
     }
     },[token])
    
     //console.log(token);
  
  return (
     <div>
        <AdminHeader/>
           <div className="row flex h-150">
          <div className=" flex flex-col items-center">
            <AdminSidebar/>
                     </div>
          <div className="col bg-amber-50 w-400">
                  <h1 className='text-center m-4 text-2xl'>Settings</h1>
            <div className="flex">
                <div className='basis-100 p-10 ps-20 '>
                    <p className='text-justify'>   Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab minus assumenda suscipit, doloribus omnis fuga vero dolorem necessitatibus blanditiis odio autem excepturi fugiat temporibus asperiores explicabo quos? Obcaecati, rerum excepturi?
                    Nihil nostrum eligendi error possimus dolores nulla adipisci natus, explicabo sint consequatur provident saepe pariatur. Numquam sed ullam iste cumque qui! Voluptas, repellat perferendis dolorem officia sunt iste culpa sequi.
                    Tenetur impedit corrupti culpal </p>
                   </div>
                   <div className='basis-150 p-10'>
                     <form className="bg-amber-950 rounded p-10 ms-20">
                        <div className="max-w-md">
                          <div className="md-2">
                           <label htmlFor="profile">
                             <input id='profile' type="file" style={{display:'none '}} onChange={e=>handleFile(e)} />
                            <img src={preview?preview:"https://icon-library.com/images/admin-icon-png/admin-icon-png-18.jpg"} width={'200px'} alt="" />
                           </label>
                          </div>

                         <div className="mb-2 block">
                           <Label htmlFor="name">Your Name</Label>
                         </div>
                         <TextInput onChange={e=>setAdminDetails({...adminDetails,username:e.target.value})} value={adminDetails.username}  id="name" type="text"  placeholder="John Doe" required />
                       </div>
                    
                       <div className="max-w-md">
                         <div className="mb-2 block">
                           <Label htmlFor="comment">Your Password</Label>
                         </div>
                        <TextInput onChange={e=>setAdminDetails({...adminDetails,password:e.target.value})} value={adminDetails.password} id="email4" type="password" icon={HiMail} placeholder="password" required />

                       </div>
                        <div className="max-w-md">
                         <div className="mb-2 block">
                           <Label htmlFor="comment">Confirm Password</Label>
                         </div>
                        <TextInput onChange={e=>setAdminDetails({...adminDetails,Cpassword:e.target.value})} value={adminDetails.Cpassword} id="email5" type="password" icon={HiMail} placeholder="password" required />

                       </div>
                     <div className='flex justify-evenly my-10'>
                        <Button  onClick={handleReset}   className='!bg-amber-900 '>Reset</Button>
                          <Button  onClick={handleProfileUpdate}  className='!bg-amber-900 '>Update</Button>
                     </div>
                     </form>
                   </div>
                 
                 </div>
            </div>
        </div>
    </div>
  )
}

export default AdminSettings