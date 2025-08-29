import React from 'react'
import { doctorsData } from '../assets/data'
import { useNavigate } from 'react-router-dom'
import { GoDotFill } from "react-icons/go";
const TopDoctor = () => {
    const navigate = useNavigate();
  return (
    <section className='pt-24 flex flex-col items-center justify-center gap-2.5'>
        <h2 className='text-3xl sm:text-4xl font-semibold'>Top Doctors to Book</h2>
        <p className='text-center'>Simply browse through our extensive list of trusted doctors.</p>
        <div className='topDoctor  grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 pt-8'>
            {doctorsData.slice(0,8).map((doc,idx)=>{
                return(
                    <div key={idx} onClick={()=>navigate(`/appointments/${doc.id}`)} className='border border-blue-200 rounded-xl overflow-hidden flex-shrink-0 transition-transform duration-300 hover:translate-y-[-10px] cursor-pointer' >
                      <div className='bg-blue-200 '><img src={doc.img} alt="" className='h-70' /></div>
                      {doc.available? <div className='flex items-center text-green-400 px-2 pt-2'><GoDotFill />Available</div>:<div className='flex items-center text-red-400 px-2 pt-2'><GoDotFill />Unavailble</div>}
                      <h2 className='px-4 text-xl font-medium '>{doc.name}</h2>
                      <p className='px-4 pb-4 '>{doc.speciality}</p>
                    </div>
                )
            })}
        </div>
        <div onClick={()=>{scrollTo(0,0);navigate("/doctors")}} className='px-6 py-3 rounded-full bg-[#2E98FE] text-white font-medium mt-8 cursor-pointer hover:bg-blue-600 transition-colors duration-200'>Show More</div>
        
    </section>
  )
}

export default TopDoctor