import React from "react";
import Button from "../../Components/Button/Index";
import D1 from "../../assets/Draw.png";

const HomeThird = () => {
  return (
    <>
      <div className="bg-[#e91f72] items-center flex-col-reverse md:flex-col lg:flex-row flex px-7 md:px-10 py-10  md:py-20">
        <div className="text-white space-y-4 md:space-y-7 md:px-10">
          <h1 className="text-4xl md:text-6xl gamja-flower-regular text-center py-3 ">
            A little About Us
          </h1>
          <h1 className=" text-sm md:text-base   text-center">
            Welcome to Little Steps Kindergarten, a joyful place where every
            child begins their learning journey with love and laughter! We
            believe that early education should be full of fun, creativity, and
            curiosity. Our caring teachers guide children to explore, imagine,
            and learn through play-based activities.
          </h1>
          <h1 className="text-sm md:text-base   text-center">
            At Little Steps, we focus on overall growth — helping children build
            confidence, good manners, and social skills while developing a love
            for learning. Our safe and colorful environment ensures that every
            child feels happy, secure, and inspired every day.
          </h1>
          <div className="flex  justify-center">
            <Button title="Read More" btn="bg-amber-300   " />
          </div>
        </div>
        <div className="lg:px-5 w-full place-items-center py-2 md:py-0">
          <img src={D1} alt="Drawing image" className="w-80 lg:w-100" />
        </div>
      </div>
    </>
  );
};

export default HomeThird;
