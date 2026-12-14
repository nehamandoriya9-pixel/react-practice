import React, { useContext } from 'react'
import { ThemeContext } from '../../context/ThemeProvider'
import { HiOutlineLightBulb } from "react-icons/hi";
import { HiLightBulb } from "react-icons/hi";
import { useNavigate } from 'react-router-dom';
import { TaskContext } from '../../context/TaskProvider';

export default function Categories() {
  const {darkMode, toggleTheme} = useContext(ThemeContext);
  const {tasks, category, categories} = useContext(TaskContext);
  const navigate = useNavigate();
  // console.log(categories)

  const categoryColour = [
    "bg-blue-400/40 border-blue-500 text-blue-700",
    "bg-red-400/40 border-red-500 text-red-700",
    "bg-green-400/40 border-green-500 text-green-700",
    "bg-yellow-400/40 border-yellow-500 text-yellow-700",
    "bg-purple-400/40 border-purple-500 text-purple-700",
  ]

  // const taskCategory = categories.map((item) => 
  // tasks.filter((item) => item.category  === item)).length
  // console.log("Category Lenght:", taskCategory)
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
                          <div className='grid grid-cols-5 p-2 gap-2 h-40 mt-10'>
                      {categories.map((item, index) => {
                        const taskCategory = tasks.filter((task) => task.category === item).length 
                        console.log("taskCategory:", taskCategory)
                        // console.log("mappp", tasks.map((task) => task.category));
                        return (
                           <div 
                           onClick={() => navigate("/catgory-card", {
                            state: {category: item}
                           })}
                           key={item} className={`border p-2 gap-2 ${categoryColour[index]}`}>
                          <h2 className={`font-bold p-2 text-center ${darkMode ? "": "text-gray-200"}`}>
                            {item}
                          </h2>
                          <p>{taskCategory} Tasks</p>
                        </div>
                        )
})}
                     </div>
                     </div>
             </div>
    </div>
  )
}
