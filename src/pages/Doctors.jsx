import React, { useEffect, useState } from 'react'
import { doctorsData, speciallity } from '../assets/data'
import { GoDotFill } from "react-icons/go";
import { useNavigate, useParams } from 'react-router-dom';

const Doctors = () => {
  const navigate =useNavigate();
  const { speciality } = useParams();
  const [selectedSpeciality,setSelectedSpecialty]=useState(speciality||"")
  const[filter,setFilter]=useState(false)
  const [isActive,setIsActive]=useState(null)
   useEffect(() => {
    if (speciality) {
      setSelectedSpecialty(speciality);
      const index = speciallity.findIndex((s) => s.speciallity === speciality);
      setIsActive(index);
    }
  }, [speciality]);
  const handleSpeciallity = (speciality)=>{
     setSelectedSpecialty(speciality)

    navigate(`/doctors/${speciality}`)
  }
  const filteredDoctors = selectedSpeciality ? doctorsData.filter((doc)=>doc.speciality===selectedSpeciality):doctorsData;
  return (
    <section className='flex flex-col sm:flex-row'>
      <div className="speciality sm:w-120 lg:w-1/3   px-4">
        <p>Browse through Doctor specialist.</p>
        <div className='hidden sm:flex flex-col gap-2 pt-3'>
          {speciallity.map((data,idx)=>{

            return (
              <div key={idx} onClick={()=>{setIsActive(idx);handleSpeciallity(data.speciallity)}} className={`py-2 cursor-pointer px-3 w-3/4 bg-yellow text-gray-600 border border-gray-400 rounded-lg ${isActive === idx ?"bg-blue-200 text-black":""}`}>
                {data.speciallity}
              </div>
            )
          })}
        </div>
        {/* for mobile */}
        <div>
          <div onClick={()=>{setFilter(!filter)}} className='block sm:hidden px-3 py-1 border w-fit border-gray-400 mt-2 rounded-md cursor-pointer'>Filters</div>
        </div>
        {filter && <div className=' flex flex-col gap-2 pt-3 sm:hidden'>
          {speciallity.map((data,idx)=>{
            return (
              <div key={idx} onClick={()=>handleSpeciallity(data.speciallity)} className='py-2 cursor-pointer px-3 w-full bg-yellow text-gray-600 border border-gray-400 rounded-lg '>
                {data.speciallity}
              </div>
            )
          })}
        </div>}
      </div>
      <div className="doctors-list w-full ">
         <div className='topDoctor  grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-4'>
                     {filteredDoctors.map((doc,idx)=>{
                         return(
                             <div key={idx} onClick={()=>navigate(`/appointments/${doc.id}`)} className='border border-blue-200 rounded-xl overflow-hidden flex-shrink-0 transition-transform duration-300 hover:translate-y-[-10px] cursor-pointer' >
                               <div className='bg-blue-200 '><img src={doc.img} alt="" className='h-60' /></div>
                               {doc.available? <div className='flex items-center text-green-400 px-2 pt-2'><GoDotFill />Available</div>:<div className='flex items-center text-red-400 px-2 pt-2'><GoDotFill />Unavailble</div>}
                               <h2 className='px-4 text-xl font-medium '>{doc.name}</h2>
                               <p className='px-4 pb-4 '>{doc.speciality}</p>
                             </div>
                         )
                     })}
                 </div>
      </div>
    </section>
  )
}

export default Doctors