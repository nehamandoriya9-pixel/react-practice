import React, { useContext, useEffect, useState} from "react";
import { ThemeContext } from "../../context/ThemeProvider";
import { HiOutlineLightBulb } from "react-icons/hi";
import { HiLightBulb } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { TaskContext } from "../../context/TaskProvider";

export default function TaskForm() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");
  const [date, setDate] = useState("");
  const [dueTime, setDueTime] = useState("");
  const [status, setStatus] = useState("");
  const {addTask} = useContext(TaskContext);

  const handleBack = (e) => {
    e.preventDefault();
    navigate("/dashboard")
  }

  const handleAddTask = (e) => {
    e.preventDefault();
    const task = {
      id: Date.now(),
      title: title,
      description: description,
      category: category,
      priority: priority,
      date: date,
      dueTime: dueTime,
      status: status,
    }
    addTask(task)
    navigate("/tasklist")
    setTitle("")
    setCategory("");
    setDescription("");
    setDate("");
    setPriority("");
    setStatus("");
    setDueTime("");
  }

  const handleCancle = () => {
    navigate("/dashboard")
  }

  
  return (
    <div
      className={`min-h-screen flex justify-center p-5  relavtive ${darkMode ? "bg-gray-300" : "bg-gray-900"}`}
    >
      <div className="absolute left-5 top-5">
          <button
          type="button"
          onClick={handleBack}
          className={`font-bold rounded-xl shadow-md p-2 ${darkMode ? "text-gray-800 bg-gray-200" : "text-gray-200 bg-gray-600"}`}>Back</button>
      </div>
      <div className="justify-start items-start">
        <div
          className={`p-4 shadow-md rounded-md w-max-2xl ${darkMode ? "bg-gray-200" : "bg-gray-700"}`}
        >
          <div className="grid grid-cols-3 items-center">
            <button onClick={toggleTheme} className="justify-self-start">
              {darkMode ? (
                <HiLightBulb className="w-7 h-7 text-yellow-500" />
              ) : (
                <HiOutlineLightBulb className="w-7 h-7 text-gray-500" />
              )}
            </button>
            <h2
              className={`font-bold text-xl ${darkMode ? "text-gray-800" : "text-gray-200"}`}
            >
              Task Form
            </h2>
          </div>
          <div>
            <form
              action=""
              className={`mt-5 p-5 rounded-md ${darkMode ? "bg-gray-300" : "bg-gray-800"}`}
            >
              <div className="flex flex-col gap-3">
                <label
                  htmlFor=""
                  className={`font-bold ${darkMode ? "text-gray-800" : "text-gray-200"}`}
                >
                  Title: <span className="text-lg">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  placeholder="Title..."
                  className={`rounded-md p-2 text-sm outline-none ${darkMode ? "bg-gray-200" : "bg-gray-700"}`}
                />
                <label
                  htmlFor=""
                  className={`font-bold ${darkMode ? "text-gray-800" : "text-gray-200"}`}
                >
                  Description:{" "}
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  placeholder="Description..."
                  className={`rounded-md p-2 text-sm ${darkMode ? "bg-gray-200" : "bg-gray-700"}`}
                />
                <div className="flex flex-col gap-3">
                  <label
                    htmlFor=""
                    className={`font-bold ${darkMode ? "text-gray-800" : "text-gray-200"}`}
                  >
                    Category <span className="text-lg">*</span>
                  </label>
                  <select
                    name=""
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    id=""
                    className={`rounded-md p-2 text-sm ${darkMode ? "bg-gray-200" : "bg-gray-700"}`}
                  >
                    <option value="">Select category</option>
                    <option value="study">Study</option>
                    <option value="work">Work</option>
                    <option value="personal">Personal</option>
                    <option value="health">Health</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-3">
                  <span
                    className={`font-bold ${darkMode ? "text-gray-800" : "text-gray-200"}`}
                  >
                    Priority <span className="text-lg">*</span>
                  </span>
                  <div className="flex gap-4">
                    <button
                    type="button"
                    onClick={() => setPriority("low")}
                    className={`p-1 rounded-xl shadow-md w-13 font-bold border ${priority === "low" ? "bg-green-400/20 text-green-900 border-green-400/30": "bg-green-400/20 text-green-600 border-green-400/30"}`}>
                      Low
                    </button>
                    <button
                    type="button"
                    onClick={() => setPriority("medium")} 
                    className={`border p-1 rounded-xl shadow-md font-bold ${priority === "medium" ? "bg-yellow-400/20 text-yellow-800  border-yellow-400/30": "bg-yellow-400/20 text-yellow-600 border border-yellow-400/30"}`}>
                      Medium
                    </button>
                    <button
                    type="button"
                    onClick={() => setPriority("high")} 
                    className={`border p-1 rounded-xl shadow-md w-13 font-bold ${priority === "high" ? "bg-red-400/20 text-red-900 border-red-400/30" : "bg-red-400/20 text-red-600  border-red-400/30"}`}>
                      High
                    </button>
                  </div>
                </div>
                <div className="flex gap-4 space-y-2">
                  <div className="flex-col flex w-70">
                    <label
                      htmlFor=""
                      className={`font-bold ${darkMode ? "text-gray-800" : "text-gray-200"}`}
                    >
                      Due Date <span className="text-lg">*</span>
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      placeholder="Select Date"
                      className={`rounded-md p-2 text-sm ${darkMode ? "bg-gray-200" : "bg-gray-700"}`}
                    />
                  </div>
                  <div className="flex-col flex w-70">
                    <label
                      htmlFor=""
                      className={`font-bold ${darkMode ? "text-gray-800" : "text-gray-200"}`}
                    >
                      Due Time<span className="text-lg">*</span>
                    </label>
                    <input
                      type="time"
                      value={dueTime}
                      onChange={(e) => setDueTime(e.target.value)}
                      placeholder="Optional"
                      className={`rounded-md p-2 text-sm ${darkMode ? "bg-gray-200" : "bg-gray-700"}`}
                    />
                  </div>
                </div>
                  <label htmlFor=""  className={`font-bold ${darkMode ? "text-gray-800" : "text-gray-200"}`}
                  >Status</label>
                  <select
                  value={status}  
                  onChange={(e) => setStatus(e.target.value)}
                  className={`rounded-md p-2 text-sm ${darkMode ? "bg-gray-200" : "bg-gray-700"}`}>
                    <option value="">Select status</option>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                  </select>
                  <div className="flex justify-between">
                  <button
                  onClick={handleAddTask} 
                  className="bg-green-400/40 p-2 rounded-md w-20 font-bold text-green-950 border-green-400/30 border">Add</button>
                  <button
                  onClick={handleCancle}
                  className="bg-red-400/40 p-2 rounded-md w-20 font-bold text-red-950 border-red-400/30 border">Cancle</button>
                  </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
