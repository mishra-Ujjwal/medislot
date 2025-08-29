import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const UserMenu = ({close}) => {
  const menuRef = useRef(null);

  useEffect(() => {
    // function to handle outside clicks
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        close(); // close the menu
      }
    };

    // listen for clicks
    document.addEventListener("mousedown", handleClickOutside);

    // cleanup
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [close]);
  return (
    <section ref={menuRef} className='h-auto w-auto absolute right-24 top-15 px-4 py-5 shadow-xl flex flex-col gap-2 !text-gray-600 rounded-md outline-none z-0'onMouseLeave={close} >
     
     <Link to={"/my-profile"}><span className='!text-gray-600'>My Profile</span></Link>
     <Link to={"/my-appointment"}><span className='!text-gray-600'>My Appointments</span></Link>

     <div>Logout</div>
    </section>
  )
}

export default UserMenu