import React from "react";
import Logo from "../../assets/H-logo3.png";

const Footer = () => {
  return (
    <>
      <div className="bg-violet-600">
        <div className=" py-20 md:py-30 text-white  place-items-center text-center  ">
          <img
            src={Logo}
            alt="Jix Kindergarten"
            className="w-20 h-20 md:w-30 md:h-30"
          />

          <h1 className="px-10 md:px-30 text-sm md:text-xl">
            "At Little Steps Kindergarten, we create a joyful and safe space for
            every child to explore and learn. Our teachers guide with care,
            creativity, and love to build a strong foundation for the future.
          </h1>
        </div>
        <h1 className="border  border-gray-200"></h1>
        <div className="flex flex-col md:flex-row md:justify-between text-center px-10 py-10 space-y-2 md:space-y-0 md:py-20  text-base text-white ">
          <h1>copyright @ 2025 Kindergarten</h1>
          <h1>Power by Kindergarten</h1>
        </div>
      </div>
    </>
  );
};

export default Footer;
