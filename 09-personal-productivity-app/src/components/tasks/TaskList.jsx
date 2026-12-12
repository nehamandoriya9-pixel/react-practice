import React, { useContext } from "react";
import { TaskContext } from "../../context/TaskProvider";
import ThemeProvider, { ThemeContext } from "../../context/ThemeProvider";
import { HiOutlineLightBulb } from "react-icons/hi";
import { HiLightBulb } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

export default function TaskList() {
  const { tasks, setTasks, setTrashTask} = useContext(TaskContext);
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleBack = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  const  handleDelete = (id) => {
    // console.log("called")
    const deletedItem = tasks.find((item) => item.id === id);
    if (deletedItem) {
      setTrashTask((prev) => [...prev, {...deletedItem, previousLocation: "tasks"}])
    }
    const deletedTask = tasks.filter((item) => item.id !== id)
    // console.log("deletedTask:", deletedTask)
    setTasks(deletedTask);
  }

  const handleView = (id) => {
    const existingItem = tasks.find((item) => item.id === id)
    if (existingItem) {
        navigate("/taskcard", {
            state: {
                existingItem
            }
        })
    }
  }

  return (
    <div
      className={`min-h-screen flex justify-center p-5  relavtive ${darkMode ? "bg-gray-300" : "bg-gray-900"}`}
    >
      <div className="absolute left-5 top-5">
        <button
          type="button"
          onClick={handleBack}
          className={`font-bold rounded-xl shadow-md p-2 ${darkMode ? "text-gray-800 bg-gray-200" : "text-gray-200 bg-gray-600"}`}
        >
          Back
        </button>
      </div>
      <div className="justify-start items-start">
        <div
          className={`p-4 shadow-md rounded-md w-5xl h-full ${darkMode ? "bg-gray-200" : "bg-gray-700"}`}
        >
          <div className="grid grid-cols-3 items-center  h-auto">
            <button onClick={toggleTheme} className="justify-self-start">
              {darkMode ? (
                <HiLightBulb className="w-7 h-7 text-yellow-500" />
              ) : (
                <HiOutlineLightBulb className="w-7 h-7 text-gray-500" />
              )}
            </button>
            <h2
              className={`font-bold text-2xl ${darkMode ? "text-gray-800" : "text-gray-200"}`}
            >
              All Tasks
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-10 p-2">
            {tasks.map((item) => (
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
                <div className="flex justify-between mt-6">
                  <button
                  onClick={() => handleDelete(item.id)}
                    className={`bg-red-400/40 rounded-md shadow-md p-2 border-red-400/30 font-bold border ${darkMode ? "text-red-700" : "text-red-900"}`}
                  >
                    Delete
                  </button>
                  <button
                  onClick={() => handleView(item.id)}
                  className="bg-gray-400/40 rounded-md shadow-md p-2 text-gray-800 border-gray-400/30 font-bold border">
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
