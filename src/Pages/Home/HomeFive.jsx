import React from "react";
import { FaQuoteRight } from "react-icons/fa";
import Button from "../../Components/Button/Index";

const HomeFive = () => {
  return (
    <>
      <div className="bg-[#19bdc5] text-white flex flex-col items-center space-y-5 py-10 md:py-20">
        <h1 className="text-sm md:text-lg gamja-flower-regular">Satisfied Parents</h1>
        <h1 className="text-2xl md:text-3xl lg:text-4xl gamja-flower-regular">Parents Testimonials</h1>
        <div className="border rounded-full max-w-15 md:max-w-30 p-3 md:p-5 text-4xl md:text-7xl border-white ">
          <FaQuoteRight />
        </div>
        <h1 className="text-sm md:text-base px-10  md:px-15 text-center ">
          We are very happy with the care and attention our child receives every
          day.The teachers are kind, patient, and truly dedicated to the kids’
          growth.Our child has become more confident and creative since joining
          here.It’s a wonderful place for children to learn, play, and shine!
        </h1>
        <h1 className="border w-30"></h1>
        <h1 className="text-base md:text-xl gamja-flower-regular">Mrs.priya</h1>
       <Button title="Read More" btn="bg-amber-300   " />
      </div>
    </>
  );
};

export default HomeFive;
