import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayouts from "./Layouts/MainLayouts";
import Home from "./Pages/Home/Index";
import About from "./Pages/About";
import Classes from "./Pages/Classes";
import FAQ from "./Pages/FAQ";
import Reviews from "./Pages/Reviews";
import Contact from "./Pages/Contact";


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayouts />}>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/faq" element={<FAQ/>} /> 
            <Route path="/reviews" element={<Reviews/>} /> 
            <Route path="/contact" element={<Contact/>} /> 
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
