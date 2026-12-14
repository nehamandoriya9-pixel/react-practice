import React, { useContext } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { TaskContext } from '../../context/TaskProvider';
import { HiOutlineLightBulb } from "react-icons/hi";
import { HiLightBulb } from "react-icons/hi";
import { ThemeContext } from '../../context/ThemeProvider';

export default function CategoryCard() {
    const {tasks} = useContext(TaskContext);
    const {darkMode, toggleTheme} = useContext(ThemeContext);
    const location = useLocation();
    const category = location?.state?.category
    const navigate = useNavigate();
    const categoryCard = tasks.filter((task) => task.category === category)

  return (
      <div
          className={`min-h-screen flex gap-4 ${darkMode ? "bg-gray-300" : "bg-gray-950"}`}
        >
          <div className="flex-1 overflow-y-auto overflow-hidden">
          <div className="flex justify-between items-start p-5">
            <div className='flex gap-3'>
            <button
            onClick={() => navigate("/dashboard")} 
            className={`rounded-xl p-2 shadow-md font-bold ${darkMode ? "bg-gray-200 text-gray-950": "bg-gray-600 text-gray-100"}`}>
              Back
            </button>
                   <h2
                     className={`text-2xl font-bold ${darkMode ? "text-gray-800" : "text-gray-200"}`}
                   >
                   Explore Your Categories
                   </h2>
         </div>
                   <div className="flex gap-3 items-center">
                     <button onClick={toggleTheme}>
                       {darkMode ? (
                         <HiLightBulb className="w-7 h-7 text-yellow-500" />
                       ) : (
                         <HiOutlineLightBulb className="w-7 h-7 text-gray-500" />
                       )}
                     </button>
                   </div>
                 </div>
                   <div
                           className={`rounded-md w-333 mx-4 space-y-5 h-130 p-4 overflow-y-auto hide-scrollbar ${darkMode ? "bg-gray-200" : "bg-gray-700"}`}
                         >
                           <div
                             className={`justify-center p-3 rounded-md shadow-md ${darkMode ? "bg-gray-400" : "bg-gray-800"}`}
                           >
                             <h2
                               className={`mx-4 font-bold text-xl ${darkMode ? "text-gray-900" : "text-gray-300"}`}
                             >
                               All Categories
                             </h2>
                             
                             </div>
                             {categoryCard.length === 0 && (
                                <div>
                                    <h2>No category Data Available</h2>
                                </div>
                             )}
                              <div className='grid grid-cols-5 p-2 gap-2 h-40 mt-10'>
                        {categoryCard.map((item) => (
                            <div
                key={item.id}
                className={`p-5 rounded-xl shadow-md border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                  darkMode
                    ? "bg-gray-200 border-gray-300 text-gray-800"
                    : "bg-gray-800 border-gray-700 text-gray-200"
                }`}
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold break-words">
                    {item.title}
                  </h2>

                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      item.priority === "high"
                        ? "bg-red-400/20 text-red-500"
                        : item.priority === "medium"
                          ? "bg-yellow-400/20 text-yellow-600"
                          : "bg-green-400/20 text-green-600"
                    }`}
                  >
                    {item.priority}
                  </span>
                </div>

                <p className="text-sm opacity-80 mb-4 break-words line-clamp-2">
                  {item.description}
                </p>

                <div className="flex flex-col gap-2 text-sm">
                  <p>
                    <span className="font-semibold">Category:</span>{" "}
                    {item.category}
                  </p>

                  <p>
                    <span className="font-semibold">Date:</span> {item.date}
                  </p>
                  <p>
                    <span className="font-semibold">Due Time:</span>{" "}
                    {item.dueTime}
                  </p>
                  <p>
                    <span className="font-semibold">Status:</span> {item.status}
                  </p>
                </div>
                
              </div>
                        ))}
                         </div>
                         </div>
                 </div>
        </div>
  )
}
