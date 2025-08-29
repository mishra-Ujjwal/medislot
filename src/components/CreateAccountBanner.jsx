import React from 'react'
import { useNavigate } from 'react-router-dom'

const CreateAccountBanner = () => {
    const navigate =useNavigate()
  return (
     <section>
        <div className='h-[40vh] relative mt-20 bg-[#2E98FE] rounded-xl flex items-center justify-center'>
            <div className="content w-full md:w-1/2 px-4  ">
             <p className='text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-medium text-white'>Book Appointment</p>
             <p className='text-2xl pt-2 sm:text-4xl md:text-4xl lg:text-5xl text-white font-medium'>With 100% Trusted Doctors</p>
             <div className='cursor-pointer bg-white w-fit px-7 py-3 mt-8  rounded-full' onClick={()=>{scrollTo(0,0); navigate("/signup")}}>Create Account</div>
            </div>
            <div className="img hidden md:block">
           <img src="/girlDoctor.png" alt="" className='h-[60vh] pb-20' />
            </div>
        </div>
        
     </section>
  )
}

export default CreateAccountBanner