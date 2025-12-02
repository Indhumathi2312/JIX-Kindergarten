import React from "react";
import H1 from "../../assets/H-1.webp";
import Button from "../../Components/Button/Index";

const HomeFirst = () => {
 
  return (
    <>
      <div className="relative lg:w-full h-150 md:h-250 lg:h-screen ">
        <div
          style={{ backgroundImage: `url(${H1})` }}
          className="inset-0  bg-fixed bg-cover  bg-center lg:bg-left flex flex-col items-center justify-center  absolute  "
        >
          <div className="bg-pink-600/40 absolute inset-0"></div>
          <div className="relative text-white flex flex-col  space-y-2 items-center justify-center    ">
            <h1 className="gamja-flower-regular text-2xl md:text-3xl lg:text-4xl">
              Welcome to Jix Kindergarten
            </h1>
            <h1 className="gamja-flower-regular text-4xl md:text-6xl lg:text-7xl text-center ">
              The perfect place for Every child
            </h1>

            <Button title="Learn More" btn="bg-amber-300" />
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeFirst;
