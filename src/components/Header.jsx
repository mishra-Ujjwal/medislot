import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const Header = () => {
  const navigate = useNavigate();
  return (
    <section className="  rounded-2xl bg-[#2E98FE] overflow-hidden">
      <div className=" hidden sm:block bg-[url('/banner.png')] bg-cover bg-center ">
        {/* Content here */}
        <div className="content sm:w-[45vw] px-10 lg:pl-15  flex flex-col gap-6 justify-center h-[38vw] ">
          <div>
            <p className="text-3xl md:text-4xl lg:text-[4vw] font-semibold text-white">
              Book Appointment
            </p>
            <p className="text-3xl md:text-4xl lg:text-[3vw]  font-semibold text-white">
              With Trusted Doctors
            </p>
          </div>
          <div className=" flex gap-3 items-center ">
            <img src="/group_profiles.png" alt="" className="w-20 h-10" />
            <p className="text-white">
              Simply browse through our extensive list of trusted doctors,
              schedule your appointment hassle-free.
            </p>
          </div>
          <div className="px-6 py-3 cursor-pointer flex items-center gap-2 bg-white rounded-full w-fit" onClick={() =>
              document.getElementById("speciallity")?.scrollIntoView({
                behavior: "smooth",
                block: "start", // makes sure it aligns at the top
              })
            }>
            Book Appointment <FaArrowRight />
          </div>
        </div>
      </div>
      {/* for mobile view */}
      <div className=" sm:hidden bg-[url('/mobilebanner.png')] pt-[20vh] h-[80vh] bg-cover bg-center flex items-start ">
        <div className="px-4  flex flex-col gap-6 justify-center h-[38vw] ">
          <div>
            <p className="text-3xl  font-semibold text-white">
              Book Appointment
            </p>
            <p className="text-3xl font-semibold text-white">
              With Trusted Doctors
            </p>
          </div>
          <div className=" ">
            <img src="/group_profiles.png" alt="" className="w-20 h-10" />
            <p className="text-white">
              Explore our curated selection of experienced healthcare
              professionals and book your appointment effortlessly.
            </p>
          </div>
          <div
           className="relative z-50 cursor-pointer px-6 py-3 flex items-center gap-2 bg-white rounded-full w-fit"
            onClick={() =>
              document.getElementById("speciallity")?.scrollIntoView({
                behavior: "smooth",
                block: "start", // makes sure it aligns at the top
              })
            }
           
          >
           Book Appointment<FaArrowRight />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
