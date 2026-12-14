import React, { useContext } from "react";
import ThemeProvider, { ThemeContext } from "../../context/ThemeProvider";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  return (
    <div
      className={`w-60 justify-center h-screen ${darkMode ? "bg-gray-200" : "bg-gray-900"}`}
    >
      <div className="flex  gap-1 justify-center">
        {/* <LuNotebookText className="text-xl mt-10 font-bold text-center" /> */}
        <h2
          className={`mt-9 font-bold text-center ${darkMode ? "text-gray-900" : "text-gray-300"}`}
        >
          Personal Productivity
        </h2>
      </div>
      <div>
        <div className="flex justify-center">
          <div
            className={`border-b mt-4 w-54 ${darkMode ? "border-gray-300" : "border-gray-600"}`}
          ></div>
        </div>
        <div>
          <div>
            <h2
              className={`mt-2 justify-center text-sm p-3 font-medium ${darkMode ? "text-gray-800" : "text-gray-300"}`}
            >
              MAIN MENU
            </h2>
            <button
              onClick={() => navigate("/dashboard")}
              className={`flex justify-center mt-3 font-bold w-50 rounded-md shadow-md mx-2 p-2 ${darkMode ? "text-gray-800 bg-gray-300 hover:bg-gray-400" : "text-gray-300 bg-gray-600 hover:bg-gray-800"}`}
            >
              Dashboard
            </button>
            <button
              onClick={() => navigate("/taskform")}
              className={`flex justify-center mt-3 font-bold w-50 rounded-md shadow-md mx-2 p-2 ${darkMode ? "text-gray-800 bg-gray-300 hover:bg-gray-400" : "text-gray-300 bg-gray-600 hover:bg-gray-800"}`}
            >
              Task
            </button>
            <button
            onClick={() => navigate("/tasklist")}
              className={`flex justify-center mt-3 font-bold w-50 rounded-md shadow-md mx-2 p-2 ${darkMode ? "text-gray-800 bg-gray-300 hover:bg-gray-400" : "text-gray-300 bg-gray-600 hover:bg-gray-800"}`}
            >
              All Task
            </button>
            <button
              className={`flex justify-center mt-3 font-bold w-50 rounded-md shadow-md mx-2 p-2 ${darkMode ? "text-gray-800 bg-gray-300 hover:bg-gray-400" : "text-gray-300 bg-gray-600 hover:bg-gray-800"}`}
            >
              Calender
            </button>
            <button
            onClick={() => navigate("/categories")}
              className={`flex justify-center mt-3 font-bold w-50 rounded-md shadow-md mx-2 p-2 ${darkMode ? "text-gray-800 bg-gray-300 hover:bg-gray-400" : "text-gray-300 bg-gray-600 hover:bg-gray-800"}`}
            >
              Categories
            </button>
          </div>
        </div>
      </div>
      <div>
        <div className="flex justify-center">
          <div
            className={`border-b mt-4 w-54 ${darkMode ? "border-gray-300" : "border-gray-600"}`}
          ></div>
        </div>
        <div>
          <div>
            <h2
              className={`mt-1 justify-center text-sm p-3 font-medium ${darkMode ? "text-gray-800" : "text-gray-300"}`}
            >
              TASK ORGANIZATION
            </h2>
            <button
            onClick={() => navigate("/archivetask")}
              className={`flex justify-center font-bold w-50 rounded-md shadow-md mx-2 p-2 ${darkMode ? "text-gray-800 bg-gray-300 hover:bg-gray-400" : "text-gray-300 bg-gray-600 hover:bg-gray-800"}`}
            >
              Archive
            </button>
            <button
            onClick={() => navigate("/trashtask")}
              className={`flex justify-center mt-2 font-bold w-50 rounded-md shadow-md mx-2 p-2 ${darkMode ? "text-gray-800 bg-gray-300 hover:bg-gray-400" : "text-gray-300 bg-gray-600 hover:bg-gray-800"}`}
            >
              Trash
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
