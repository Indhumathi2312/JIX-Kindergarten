import React from "react";

const Background = ({ img, title = "", }) => {
  return (
    <>
      <div className="relative lg:w-full h-150 md:h-250 lg:h-screen ">
        <div
          style={{ backgroundImage: `url(${img})` }}
          className="inset-0  bg-fixed bg-cover  bg-center lg:bg-left flex flex-col items-center justify-center  absolute  "
        >
          <div className="bg-pink-600/40 absolute inset-0"></div>
          <div className="relative text-white flex flex-col  space-y-2 items-center justify-center    ">
            <h1 className="gamja-flower-regular text-4xl md:text-6xl lg:text-7xl text-center ">
              {title}
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Background;
