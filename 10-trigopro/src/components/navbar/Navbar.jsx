import React, { useContext, useEffect, useRef, useState } from "react";
import { ThemeContext } from "../../context/ThemeProvider";
import { HiOutlineLightBulb } from "react-icons/hi";
import { HiLightBulb } from "react-icons/hi2";
import { NavLink} from "react-router-dom";
import { RiDashboardFill } from "react-icons/ri";
import { BsCalculator } from "react-icons/bs";
import { VscGraphLine } from "react-icons/vsc";
import { FaCircle } from "react-icons/fa";
import { FcCalculator } from "react-icons/fc";

export default function Navbar() {
  const { darkMode, toggleButton } = useContext(ThemeContext);
  const [openMenu, setMenuopen] = useState(false);
  const menuRef = useRef();

  useEffect(() => {
    console.log("effect")
    const handleClickEvent = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuopen(false);
      }
      console.log("called")
    }
    document.addEventListener("mousedown", handleClickEvent)
    return () => {
      document.removeEventListener("mousedown", handleClickEvent)
    }
  },[])
   return (
    <div className={`fixed top-0 left-0 z-10 h-20 w-full border-b box-border ${
  darkMode ? "bg-olive-200 border-olive-300" : "bg-olive-700 border-olive-600"
}`}>
      <div className="flex justify-between relative">
        <div className="flex">
        <h2
          className={`mx-10 sm:text-xl mt-2 font-bold flex gap-2 ${darkMode ? "text-olive-900" : "text-olive-100"}`}
        >
          <FcCalculator className="mt-1 h-7 w-7"/>
          TrigoPro
        </h2>
        </div>
        <div className="hidden md:flex gap-8 items-center ml-auto mr-6 mt-3">
           <div className={`flex justify-center`}>
        <NavLink
        to="/"
         className={({ isActive }) =>
    `flex flex-col items-center justify-center gap-1 p-2 md:p-2 sm:p-2 rounded-md shadow-md font-bold text-olive-200 ${
      isActive ? "bg-blue-500" : "bg-olive-600"
    }`
  }>
          <RiDashboardFill className={``}/>
          <h2 className={``}>Dashboard</h2>
        </NavLink>
      </div>
       <div className={`flex justify-center`}>
        <NavLink
        to="/calculator"
                 className={({ isActive }) =>
    `flex flex-col items-center justify-center gap-1 p-2 rounded-md shadow-md font-bold  text-olive-200 ${
      isActive ? "bg-blue-500" : "bg-olive-600"
    }`
  }>
          <BsCalculator className={``}/>
          <h2 className={``}>CalCulator</h2>
        </NavLink>
      </div>
       <div>
        <NavLink
        to="/graph"
         className={({ isActive }) =>
    `flex flex-col items-center justify-center gap-1 p-2 rounded-md shadow-md font-bold text-olive-200 ${
      isActive ? "bg-blue-500" : "bg-olive-600"
    }`
  }>
          <VscGraphLine />
          Graph
        </NavLink>
      </div>
      <div>
        <NavLink
        to="/unit-circle"
          className={({ isActive }) =>
    `flex flex-col items-center justify-center gap-1 p-2 rounded-md shadow-md font-bold text-olive-200 ${
      isActive ? "bg-blue-500" : "bg-olive-600"
    }`
  }>
         <FaCircle />
          Unit Circle
        </NavLink>
      </div>
        <button className={`mx-2 text-xl `} onClick={toggleButton}>
          {darkMode ? (
            <HiLightBulb className="text-olive-400 text-xl h-8 w-8" />
          ) : (
            <HiOutlineLightBulb className="text-yellow-400 text-xl h-8 w-8" />
          )}
        </button>
        </div>
        <div className="md:hidden flex mt-3">
          <button
          onClick={() => setMenuopen(!openMenu)}
          className={`md:hidden ml-auto mr-6 p-2 rounded-md shadow-md font-bold ${darkMode ? "bg-olive-100 text-olive-800": "bg-olive-600 text-olive-200"}`}>Menu</button>
          <div>
          <button className={`mx-2 text-xl`} onClick={toggleButton}>
          {darkMode ? (
            <HiLightBulb className="text-olive-400 text-xl h-8 w-8" />
          ) : (
            <HiOutlineLightBulb className="text-yellow-400 text-xl h-8 w-8" />
          )}
        </button>
        </div>
        </div>
        {openMenu &&(
          <div ref={menuRef} className={`md:hidden sm:hidden flex flex-col gap-4 absolute top-15 right-0 w-50 p-4 z-50 ${darkMode ? "bg-olive-300": "bg-olive-700"}`}>
              <div className="md:hidden sm:hidden gap-8 items-center ml-auto mr-6 mt-3 space-y-3">
           <div className={`flex justify-center`}>
        <NavLink
        to="/"
         className={({ isActive }) =>
    `flex items-center justify-center gap-1 p-2 md:p-2 sm:p-2 rounded-md shadow-md font-bold w-40 text-olive-200 ${
      isActive ? "bg-blue-500" : "bg-olive-600"
    }`
  }>
          <RiDashboardFill className={``}/>
          <h2 className={``}>Dashboard</h2>
        </NavLink>
      </div>
       <div className={`flex justify-center`}>
        <NavLink
        to="/calculator"
                 className={({ isActive }) =>
    `flex items-center justify-center gap-1 p-2 rounded-md shadow-md font-bold w-40 text-olive-200 ${
      isActive ? "bg-blue-500" : "bg-olive-600"
    }`
  }>
          <BsCalculator className={``}/>
          <h2 className={``}>CalCulator</h2>
        </NavLink>
      </div>
       <div>
        <NavLink
        to="/graph"
         className={({ isActive }) =>
    `flex items-center justify-center gap-1 p-2 rounded-md shadow-md font-bold w-40 text-olive-200 ${
      isActive ? "bg-blue-500" : "bg-olive-600"
    }`
  }>
          <VscGraphLine />
          Graph
        </NavLink>
      </div>
      <div>
        <NavLink
        to="/unit-circle"
          className={({ isActive }) =>
    `flex w-40 items-center justify-center gap-1 p-2 rounded-md shadow-md font-bold text-olive-200 ${
      isActive ? "bg-blue-500" : "bg-olive-600"
    }`
  }>
         <FaCircle />
          Unit Circle
        </NavLink>
      </div>
       <div>
        <button 
        onClick={() => setMenuopen(false)}
        className={`p-2 w-40 rounded-md shadow-md text-olive-200 font-bold ${darkMode ? "bg-olive-600": "bg-olive-600"}`}>Close</button>
        </div>
        </div>
          </div>
        )}
        </div>
    </div>
  );
}
