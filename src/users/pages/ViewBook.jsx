import React, { useEffect } from 'react'
import Header from '../components/Header'
import { IoIosImages } from "react-icons/io";
import { useParams } from 'react-router-dom';
import { useState } from 'react'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { IoCameraOutline } from "react-icons/io5";
import { getABookAPI, makePaymentAPI } from '../../services/allAPIs';
import { serverURL } from '../../services/serverURL';
import {loadStripe} from '@stripe/stripe-js';


function ViewBook() {
  //get id of particular book
  const {id}=useParams()
  console.log(id);
  //to hold token
  const [token,setToken]=useState("")
 const [open, setOpen] = useState(false)
 const [bookData,setBookData]=useState({})
 const [UploadedImages,setUploadedImages]=useState([])
//API Call
    const getABook=async(id)=>{
      console.log("get a book");
      const reqHeader ={
        Authorization:`Bearer ${token}`
      }
      try{
const result=await getABookAPI(id,reqHeader)
console.log(result);
setBookData(result.data)
setUploadedImages(result.data.UploadedImages)

      }
      catch(err){
        console.log(err);
        
      }

    }
    console.log(UploadedImages);
   
    const makepayment=async()=>{
      console.log(bookData);
      //intializing a stripe instance
      const stripe = await loadStripe('pk_test_51RxOnLJT14xWQenxd1QAyuc4mdUFFlSx3No0e2Low9NOg1COykUuwhteu2gLNDjUTxknXxzSs0ySAGwKIFpVzjXI00OlPIinRj');
      console.log(stripe);
      //data to be updated in the backend
       const reqHeader = {
        Authorization: `Bearer ${token}`
      }
      const reqBody={
        bookDetails : bookData
      }
      try{
const result = await makePaymentAPI(reqBody,reqHeader)
console.log(result);
const sessionID = result.data.sessionID
const response= stripe.redirectToCheckout({
  sessionId:sessionID

})
if(response.error){
  console.log("error in payment");
  
}
      }
      catch(err){
        console.log("error"+err);
        
      }
    }
    useEffect(()=>{
      setToken(sessionStorage.getItem("token"))
 },[token])
 console.log(token);
  useEffect(()=>{
    if(token){
 getABook(id)
 
    }
   
  },[token])
  return (
    <div>
      <Header />


      <div className="flex justify-around mt-40 p-20 mx-20 border-0 shadow-2xl rounded-2xl bg-amber-10">
        <div className="w-2/5 ..."> <img src={bookData?.imageUrl} width={'400px'} height={'200px'} alt="" />
        </div>
        
        <div className="w-3/5 text-center">
             <div className="flex justify-end">
 
<div>
      <button
        onClick={() => setOpen(true)}
        className="rounded-md bg-gray-950/5 px-2.5 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-950/10"
      >
         <IoIosImages className='text-4xl' />
      </button>
      <Dialog open={open} onClose={setOpen} className="relative z-10">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <DialogPanel
              transition
              className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
            >
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                 
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                    <DialogTitle as="h3" className="text-2xl font-bold text-gray-900 ">
                     Book Photos
                    </DialogTitle>
                    <div className="mt-2">
                      <p className="text-md text-blue-500 mt-2 mb-2  flex items-center gap-2">
                       <IoCameraOutline className="text-lg"/>Camera click of the book in the hand of seller
                      </p>
                    </div>
                   <div className='flex gap-7'>
                    {
                      UploadedImages? UploadedImages?.map((item)=>(
                        <>
                        <img src={`${serverURL}/upload/${item}`} width={'100px'} height={'50px'} alt="" />
                       
                        </>
                      )) : "No images found"
                    }
                     </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-500 sm:ml-3 sm:w-auto"
                >
                  Cancel
                </button>
              
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </div>

</div>

          <h3 className='text-3xl my-5' >  {bookData?.title}</h3>
          <p className='text-2xl mb-3'>{bookData?.author}</p>

           <p>{bookData?.publisher}</p>

          <p>{bookData?.language}
          </p>

          <p>{bookData?.noofpages}
          </p>

         <p>{bookData?.userMail}
          </p>

          <p>{bookData?.price}
          </p>
          <p>{bookData?.dprice}
          </p>

          <p>{bookData?.isbn}
          </p>

          <p>{bookData?.abstract}
          </p>
          <div className='flex justify-around mt-8'>
         
<div className="flex gap-4 mt-4">
  {/* Buy Now Button */}
  <button
  onClick={makepayment}
    type="button"
    className="text-white !bg-amber-900 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
  >
    <svg
      className="w-4 h-4 me-2"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 18 21"
    >
      <path d="M15 12a1 1 0 0 0 .962-.726l2-7A1 1 0 0 0 17 3H3.77L3.175.745A1 1 0 0 0 2.208 0H1a1 1 0 0 0 0 2h.438l.6 2.255v.019l2 7 .746 2.986A3 3 0 1 0 9 17a2.966 2.966 0 0 0-.184-1h2.368c-.118.32-.18.659-.184 1a3 3 0 1 0 3-3H6.78l-.5-2H15Z" />
    </svg>
    Buy now
  </button>

  {/* Back Button */}
  <button
    type="button"
    className="text-white !bg-amber-900 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
  >
    Back
    <svg
      className="rtl:rotate-180 w-4 h-4 ms-2"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 14 10"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M1 5h12m0 0L9 1m4 4L9 9"
      />
    </svg>
  </button>
</div>


          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewBook