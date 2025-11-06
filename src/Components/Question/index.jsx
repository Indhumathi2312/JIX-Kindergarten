import React, { useState } from "react";
import { FaCaretRight, FaCaretUp } from "react-icons/fa";

const Question = ({ Ques, children }) => {
  const [Show, setShow] = useState(false);
  return (
    <>
      <div>
        <button
          onClick={() => setShow(!Show)}
          className={`flex items-center lg:gap-3 ${Show ?`text-pink-600`: `text-black` }`} 
        >
          <span>{Show ? <FaCaretUp /> : <FaCaretRight />}</span>
          <span className="gamja-flower-regular text-lg md:text-2xl lg:text-3xl ">{Ques}</span>
        </button>
        {Show && <h1 className="text-[12px] md:text-sm lg:text-base max-w-md text-amber-900 pl-5 md:pl-7 ">{children}</h1>}
      </div>
    </>
  );
};

export default Question;
