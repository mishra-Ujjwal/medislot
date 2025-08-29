import React, { useState } from "react";
import { doctorsData } from "../assets/data";
import { useParams } from "react-router-dom";
import { IoMdInformationCircle } from "react-icons/io";
import { MdVerified } from "react-icons/md";
import { GoDotFill } from "react-icons/go";

const Appointments = () => {
  const { docId } = useParams();
  const doctor = doctorsData.find((d) => d.id === parseInt(docId));

  const today = new Date();
  const dayIndex = today.getDay();
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const [activeDay, setActiveDay] = useState(null);
  const [activeTime, setActiveTime] = useState(null);

  //related doctors
  const relatedDoctor = doctorsData.filter(
    (doc) => doc.speciality === doctor.speciality && doc.id !== doctor.id
  );
  console.log(relatedDoctor);

  // Generate 30-min interval slots
  const generateTimeSlots = (start, end) => {
    const slots = [];
    let startTime = new Date();
    startTime.setHours(start, 0, 0, 0);

    let endTime = new Date();
    endTime.setHours(end, 0, 0, 0);

    while (startTime < endTime) {
      const hours = startTime.getHours();
      const minutes = startTime.getMinutes();
      const label = `${hours % 12 === 0 ? 12 : hours % 12}:${
        minutes === 0 ? "00" : minutes
      } ${hours >= 12 ? "PM" : "AM"}`;
      slots.push(label);
      startTime.setMinutes(startTime.getMinutes() + 30);
    }
    return slots;
  };

  const timeSlots = generateTimeSlots(9, 19); // 9AM - 8PM

  return (
    <section className="p-4">
      {/* Doctor Info */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Doctor Image */}
        <div className="relative w-full lg:w-1/3 bg-blue-300 border rounded-md h-72 flex items-center justify-center">
          <img
            src={doctor.img}
            alt={doctor.name}
            className="h-full rounded-md object-cover"
          />
        </div>

        {/*  Doctor Details */}
        <div className="w-full lg:w-2/3 border rounded-md px-6 py-4  flex flex-col gap-2">
          <p className="text-2xl sm:text-3xl font-semibold flex items-center gap-1">
            {doctor.name}{" "}
            <MdVerified className="text-blue-500 text-xl sm:text-2xl" />
          </p>
          <p>
            {doctor.degree}{" "}
            <span className="px-2 text-xs py-1 text-gray-600 border border-gray-400 rounded-full cursor-pointer">
              {doctor.experience}
            </span>
          </p>
          <p className="flex font-semibold items-center gap-1">
            About <IoMdInformationCircle />
          </p>
          <p className="text-sm sm:text-base">{doctor.about}</p>
          <p className="pt-2 text-lg">
            Appointment Fee:{" "}
            <span className="font-semibold">Rs.{doctor.appointmentFee}</span>
          </p>
        </div>
      </div>

      {/* Booking Slots */}
      <div className="mt-8">
        <p className="text-lg sm:text-xl font-semibold">Booking Slots</p>
        <div className="flex flex-wrap gap-3 mt-4">
          {[...Array(7)].map((_, i) => {
            const date = new Date();
            date.setDate(today.getDate() + i);
            return (
              <div
                key={i}
                onClick={() => {
                  setActiveDay(date); // store actual date object
                  setActiveTime(null); // reset time when day changes
                }}
                className={`border px-3 py-2 sm:px-4 sm:py-3 rounded-full text-center cursor-pointer text-sm sm:text-lg transition-all duration-200 
                  ${
                    activeDay?.getDate() === date.getDate()
                      ? "bg-blue-500 text-white"
                      : "bg-white text-black"
                  }`}
              >
                {days[(dayIndex + i) % 7]}
                <br />
                {date.getDate()}
              </div>
            );
          })}
        </div>
      </div>

      {/* Time Slots */}
      {activeDay && (
        <div className="mt-6">
          <p className="text-lg sm:text-xl font-semibold">Available Times</p>

          <div className="flex flex-wrap gap-3 mt-4">
            {timeSlots
              .filter((slot) => {
                // If activeDay is today, remove past slots
                if (activeDay.toDateString() === today.toDateString()) {
                  const [time, period] = slot.split(" "); // e.g. ["2:30", "PM"]
                  let [hours, minutes] = time.split(":").map(Number);

                  if (period === "PM" && hours !== 12) hours += 12;
                  if (period === "AM" && hours === 12) hours = 0;

                  const slotTime = new Date();
                  slotTime.setHours(hours, minutes, 0, 0);

                  return slotTime > new Date(); // keep only future slots
                }
                return true; // for other days, show all slots
              })
              .map((slot, i) => (
                <div
                  key={i}
                  onClick={() => setActiveTime(slot)}
                  className={`border px-3 py-2 sm:px-4 sm:py-2 rounded-full cursor-pointer text-sm sm:text-base transition-all duration-200 
              ${
                activeTime === slot
                  ? "bg-green-500 text-white"
                  : "bg-white text-black"
              }`}
                >
                  {slot}
                </div>
              ))}

            {/* If today & no future slots left */}
            {activeDay.toDateString() === today.toDateString() &&
              timeSlots.filter((slot) => {
                const [time, period] = slot.split(" ");
                let [hours, minutes] = time.split(":").map(Number);

                if (period === "PM" && hours !== 12) hours += 12;
                if (period === "AM" && hours === 12) hours = 0;

                const slotTime = new Date();
                slotTime.setHours(hours, minutes, 0, 0);

                return slotTime > new Date();
              }).length === 0 && (
                <p className="text-red-500 mt-4 text-sm sm:text-base">
                  All time slots for today are over. Please select another day.
                </p>
              )}
          </div>
        </div>
      )}

      <button
        style={{ backgroundColor: "blue", opacity: 0.8, color: "white" }}
        className="rounded-lg mt-5"
      >
        Book Appointment
      </button>

      <div className="flex flex-col items-center justify-center">
        <p className="text-3xl pt-24">Related Doctors</p>
        <p className="pt-4 text-center">
          Simply browse through our extensive list of trusted doctors.
        </p>
        <div className="topDoctor mt-4  grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-4">
          {relatedDoctor.map((doc, idx) => {
            return (
              <div
                key={idx}
                onClick={() => navigate(`/appointments/${doc.id}`)}
                className="border border-blue-200 rounded-xl overflow-hidden flex-shrink-0 transition-transform duration-300 hover:translate-y-[-10px] cursor-pointer"
              >
                <div className="bg-blue-200">
                  <img src={doc.img} alt="" className="h-60" />
                </div>
                {doc.available ? (
                  <div className="flex items-center text-green-400 px-2 pt-2">
                    <GoDotFill />
                    Available
                  </div>
                ) : (
                  <div className="flex items-center text-red-400 px-2 pt-2">
                    <GoDotFill />
                    Unavailble
                  </div>
                )}
                <h2 className="px-4 text-xl font-medium ">{doc.name}</h2>
                <p className="px-4 pb-4 ">{doc.speciality}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Appointments;
