import React, { useContext } from 'react'
import Navbar from '../navbar/Navbar'
import { ThemeContext } from '../../context/ThemeProvider'
import { BsCalculatorFill } from 'react-icons/bs';
import { VscGraphLine } from 'react-icons/vsc';
import { FaCircle, FaHistory } from 'react-icons/fa';
import { NavLink} from "react-router-dom";

export default function Dashboard() {
  const {darkMode} = useContext(ThemeContext);

  const cards = [
    {
      id: 1,
      icon: <BsCalculatorFill/>,
      title: "Scientific Calculator",
      decription: "Advanced calculations",
      path: "/calculator"
    },
    {
      id: 2,
      icon: <VscGraphLine/>,
      title: "Graph Plotter",
      decription: "Visualize functions",
      path: "/graph"
    },
    {
      id: 3,
      icon: <FaCircle/>,
      title: "Unit Circle",
      decription: "Explore angles",
      path: "/unit-circle"
    },
    {
      id: 4,
      icon: <FaHistory/>,
      title: "History",
      decription: "Previous calculations",
      path: "history"
    }
  ]
  return (
    <div className=''>
        {/* <Navbar/> */}
        <div className={`min-h-screen pt-25 flex ${darkMode ? "bg-olive-300" : "bg-olive-900"}`}>
          <div className='flex flex-col space-y-3'>
              <h2 className={`mx-10 text-xl font-bold md:text-2xl sm:text-2xl ${darkMode ? "text-olive-900" :  "text-olive-200"}`}>Welcome to TrigoPro</h2>
              <p className={`mx-10 text-sm  md:text-sm sm:text-sm ${darkMode ? "text-olive-900" :  "text-olive-200"}`}>Your all-in-one scientific mathematics workspace.</p>
              
              <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 p-2 mx-10 gap-2 space-y-3 sm:space-y-4 sm:gap-10`}>
                {cards.map((item) => (
                  <NavLink
                  to={item.path}
                  key={item.id} 
                  className={`p-2 rounded-md shadow-md h-40 sm:h-30 w-full md:h-40 md:w-80 ${darkMode ? "bg-olive-400": "bg-olive-700"}`}> 
                  <div className='flex flex-col'>
                    <h2 className={`p-2 text-xl ${darkMode ? "text-olive-900" : "text-olive-200"}`}>{item.icon}</h2>
                    <p className={`p-2 sm:text-xl font-bold ${darkMode ? "text-olive-900" : "text-olive-200"}`}>{item.title}</p>
                    <span className={`p-2 text-sm ${darkMode ? "text-olive-900" : "text-olive-200"}`}>{item.decription}</span>
                    </div>
                  </NavLink>
                ))

                }
              </div>
              <div>
                </div>
            </div>
        </div>
    </div>
  )
}
