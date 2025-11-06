import React from "react";
import { Link } from "react-router-dom";

const Button = ({ title = "", btn = "" }) => {
  return (
    <>
      <div className="py-3">
        <Link to="/"
          className={` rounded-2xl  px-5 py-2 text-sm md:text-base cursor-pointer
             ${btn}`}
        >
          {title}
        </Link>
      </div>
    </>
  );
};

export default Button;
