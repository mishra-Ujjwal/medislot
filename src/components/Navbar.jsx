import { Link, NavLink, useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import { IoMdArrowDropdown } from "react-icons/io";
import { useState } from "react";
import UserMenu from "./UserMenu";

export default function Navbar() {
  const navigate = useNavigate()
  const [showUserMenu,setShowUserMenu]=useState(false)

  return (
    <nav className="w-full bg-white/80 backdrop-blur-md shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="w-fit">
          <img src="/logo1.png" alt="MediSlot" className="h-10 w-auto" />
        </Link>

        {/* Center links */}
        <div className="hidden md:flex space-x-8 font-medium">
          <NavLink to="/" end className="no-underline">
            {({ isActive }) => (
              <span className={isActive ? "text-blue-600 transition" : "text-gray-600 hover:text-blue-600 transition"}>
                Home
              </span>
            )}
          </NavLink>

          <NavLink to="/doctors" className="no-underline">
            {({ isActive }) => (
              <span className={isActive ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-600"}>
                All Doctors
              </span>
            )}
          </NavLink>

          <NavLink to="/about" className="no-underline">
            {({ isActive }) => (
              <span className={isActive ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-600"}>
                About
              </span>
            )}
          </NavLink>

          <NavLink to="/contact" className="no-underline">
            {({ isActive }) => (
              <span className={isActive ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-600"}>
                Contact Us
              </span>
            )}
          </NavLink>
        </div>

        {/* Profile */}
        <div className="relative flex items-center p-2 rounded-full hover:bg-blue-100 transition no-underline" onMouseEnter={()=>setShowUserMenu(true)} onClick={()=>setShowUserMenu(true)}>
          <User className="w-6 h-6 text-blue-600" />
          <IoMdArrowDropdown size={20} />
        </div>
        {/* show usermenu */}
        {showUserMenu && <UserMenu close={()=>setShowUserMenu(false)}/>}
        {/* create account */}
        {/* <div className="cursor-pointer" onClick={()=>navigate("/signup")}><span className="border rounded-full px-6 py-3 bg-blue-500 text-white text-sm">Create Account</span></div> */}
      </div>
    </nav>
  );
}
