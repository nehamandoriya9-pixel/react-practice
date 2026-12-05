import React, { useContext, useState } from "react";
import Sidebar from "../sidebar/Sidebar";
import { ThemeContext } from "../../context/ThemeProvider";
import { HiOutlineLightBulb } from "react-icons/hi";
import { HiLightBulb } from "react-icons/hi";
import { AuthContext } from "../../context/AuthProvider";

export default function Dashboard() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const { user, isNewUser } = useContext(AuthContext);
  const [search, setSearch] = useState("");
  const greetings = () => {
    const hours = new Date().getHours();
    if (hours < 12) return "Good Morning";
    if (hours < 17) return "Good Afternoon";
    if (hours < 21) return "Good Evening";

    return "Good Night";
  };
  return (
    <div
      className={`min-h-screen flex gap-4 ${darkMode ? "bg-gray-300" : "bg-gray-950"}`}
    >
      <Sidebar />

      <div className="flex-1">
        <div className="flex justify-between items-start p-5">
          <h2
            className={`text-xl font-bold ${darkMode ? "text-gray-800" : "text-gray-200"}`}
          >
            {isNewUser ? greetings() : "Welcome Back"} {user?.userName}!
          </h2>

          <div className="flex gap-3 items-center">
            <input
              type="text"
              placeholder="Search..."
              className={`p-2 rounded-md shadow-md ${darkMode ? "bg-gray-200" : "bg-gray-600 text-gray-200 text-sm"}`}
            />

            <button onClick={toggleTheme}>
              {darkMode ? (
                <HiLightBulb className="w-7 h-7 text-yellow-500" />
              ) : (
                <HiOutlineLightBulb className="w-7 h-7 text-gray-500" />
              )}
            </button>
          </div>
        </div>

        <div className="mt-6 p-4">
          <div className="grid grid-cols-4 gap-3 pt-2 h-20">
          <span className={`p-2 text-center font-bold text-xl ${darkMode ? "bg-gray-200 text-gray-900" : "bg-gray-700  text-gray-200"}`}>Completed</span>
          <span className={`p-2 text-center font-bold text-xl ${darkMode ? "bg-gray-200 text-gray-900" : "bg-gray-700  text-gray-200"}`}>Pending</span>
          <span className={`p-2 text-center font-bold text-xl ${darkMode ? "bg-gray-200 text-gray-900" : "bg-gray-700  text-gray-200"}`}>Overdue</span>
          <span className={`p-2 text-center font-bold text-xl ${darkMode ? "bg-gray-200 text-gray-900" : "bg-gray-700  text-gray-200"}`}>Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
