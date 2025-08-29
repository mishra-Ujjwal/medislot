import React from "react";
import { speciallity } from "../assets/data";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const FindBySpeciality = () => {
  return (
    <section id="speciallity" className="w-full flex items-center justify-center flex-col gap-4 pt-20 max-w-xs sm:max-w-screen overflow-hidden">
      <p className="text-3xl font-medium">Find By Speciality</p>
      <p className="text-center max-w-xl px-4">
        Simply browse through our extensive list of trusted doctors, schedule
        your appointment hassle-free.
      </p>

      {/* Only this part scrolls */}
      <div  className="w-full overflow-x-auto overscroll-x-contain scrollbar-hide">
        <div className="flex gap-5 items-center pt-5 sm:justify-center whitespace-nowrap">
          {speciallity.map((data, idx) => (
            <Link
              onClick={() => scrollTo(0, 0)}
              to={`/doctors/${data.speciallity}`}
              key={idx}
              className={`flex flex-col items-center gap-1 cursor-pointer 
        flex-shrink-0 transition-transform duration-300 hover:-translate-y-2 
        ${idx === 0 ? "pl-4" : ""} ${
                idx === speciallity.length - 1 ? "pr-4" : ""
              }`}
            >
              <img
                src={data.img}
                alt={data.speciallity}
                className="w-16 sm:w-20 md:w-24 lg:w-28"
              />
              <p className="text-xs sm:text-sm md:text-base text-gray-600">
                {data.speciallity}
              </p>
            </Link>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default FindBySpeciality;
