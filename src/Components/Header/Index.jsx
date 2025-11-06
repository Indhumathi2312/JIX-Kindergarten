import React, { useState } from "react";
import Logo from "../../assets/H-logo3.png";
import { useLocation } from "react-router-dom";
import { MdClose } from "react-icons/md";
import { BiMenu } from "react-icons/bi";

const Header = () => {
  const [Open, SetOpen] = useState(false);
  const location = useLocation();
  const CurrentPath = location.pathname;

  const Change = () => {
    SetOpen((prev) => !prev);
  };
  const Head = [
    { Name: "Home", path: "/" },
    { Name: "About", path: "/about" },
    { Name: "Classes", path: "/classes" },
    { Name: "FAQ", path: "/faq" }, 
    { Name: "Reveiws", path: "/reviews" },
    { Name: "Contact", path: "/contact" },
  ];
  return (
    <>
      <div className="flex flex-row items-center justify-between px-10 bg-pink-600 py-1 ">
        {/* ----large screen--- */}
        <div className="w-20 md:w-30 h-20 md:h-30  ">
          <img src={Logo} alt="Jix kindergarten" clas />
        </div>
        <div className="flex gap-10 ">
          {Head?.map((items, Kinder) => (
            <div key={Kinder} className="lg:block hidden">
              <a
                href={items.path}
                className={` text-lg font-bold  ${ CurrentPath === items.path
                  ? "text-[#414040] font-semibold"
                  : "text-white"} `}
              >
                {items.Name}
              </a>
            </div>
          ))}
        </div>{" "}
        {/* -----small screen---- */}
        <div className="lg:hidden block">
          <h1 onClick={Change} className="text-3xl md:text-4xl text-white">
            {" "}
            {Open ? <MdClose /> : <BiMenu />}
          </h1>
        </div>
      </div>
      {Open && (
        <h1 className="block text-[15px]   duration-300 font-normal lg:hidden">
          {Head?.map((items, Kinder) => (
            <a
              key={Kinder}
              href={items.path}
              className={`flex flex-col justify-center px-3 py-2 shadow-[0_2px_4px_0_rgba(0,0,0,0.1)] ${
                CurrentPath === items.path
                  ? "text-[#EB5058] font-semibold"
                  : "text-gray-600"
              }`}
            >
              {items.Name}
            </a>
          ))}
        </h1>
      )}
    </>
  );
};

export default Header;
