import React from 'react'
import Header from '../components/Header'
import PageFooter from '../../components/PageFooter'
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineLocalPhone } from "react-icons/md";
import { MdOutlineAttachEmail } from "react-icons/md";
import { Label, Textarea, TextInput } from "flowbite-react";
import { HiMail } from "react-icons/hi";
import { Button } from "flowbite-react";
function Contact() {
  return (
    <div>
      <Header/>
      <section className='mt-20'>
        <div>
          <p className='text-4xl text-center'>Contact </p>
          <p className='text-justify px-10 py-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. At,
             libero blanditiis tempore expedita suscipit obcaecati assumenda nam delectus, 
             animi laboriosam aliquid vitae nostrum iure, pariatur tempora quaerat eos. Dolorum, minus.</p>
        </div>
      </section>
      <section>
        <div className="flex justify-around m-10">
          <div className='flex'><IoLocationOutline className='text-red-700 text-3xl'/><p>Kakkanad,Kochi</p></div>
          <div className='flex'><MdOutlineLocalPhone className='text-3xl'/>+91-9846576454</div>
          <div className='flex'><MdOutlineAttachEmail className='text-3xl'/>secretshelf@gmail.com</div>
        </div>
      </section>
      <div className="flex">
        <div className='basis-150 p-10'>
          <form className="bg-amber-950 p-10 ms-20">
                       <div className="max-w-md">
      <div className="mb-2 block">
        <Label htmlFor="name">Your Name</Label>
      </div>
      <TextInput id="name" type="text"  placeholder="David" required />
    </div>
             <div className="max-w-md">
      <div className="mb-2 block">
        <Label htmlFor="email4">Your email</Label>
      </div>
      <TextInput id="email4" type="email" icon={HiMail} rightIcon={HiMail} placeholder="name@flowbite.com" required />
    </div>
             <div className="max-w-md">
      <div className="mb-2 block">
        <Label htmlFor="comment">Your message</Label>
      </div>
      <Textarea id="comment" placeholder="Leave a comment..." required rows={4} />
    </div>
    <Button className='!bg-amber-900 ms-30 my-5'>Send Message</Button>
          </form>
        </div>
        <div className='ps-20 p-10'>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62863.746756831846!2d76.30765257910157!3d10.018164399999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080ffce877d5ef%3A0x8bef6870ad11b98!2sLuminar%20Technolab!5e0!3m2!1sen!2sin!4v1751105296345!5m2!1sen!2sin" width="500" height="350" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
      <PageFooter/>
    </div>
  )
}

export default Contact
