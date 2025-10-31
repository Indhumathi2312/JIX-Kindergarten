import React from "react";

const Button = ({ title = "", btn = "" }) => {
  return (
    <>
      <div className="py-3">
        <button
          className={` rounded-2xl  px-5 py-2 text-sm md:text-base cursor-pointer ${btn}`}
        >
          {title}
        </button>
      </div>
    </>
  );
};

export default Button;
