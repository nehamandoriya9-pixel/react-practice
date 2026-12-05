import React, { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeProvider";

export default function TaskCard() {
  const location = useLocation();
  const navigate = useNavigate();

  const { darkMode } = useContext(ThemeContext);
  const task = location.state?.existingItem;

  if (!task) {
    return (
      <div className={`min-h-screen flex justify-center items-center ${
        darkMode ? "bg-gray-300" : "bg-gray-900"
      }`}>
        <p className={darkMode ? "text-gray-800" : "text-gray-200"}>
          Task not found.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen flex justify-center items-center p-5 ${
        darkMode ? "bg-gray-300" : "bg-gray-900"
      }`}
    >
      <div
        className={`w-full max-w-2xl p-8 rounded-2xl shadow-xl border ${
          darkMode
            ? "bg-gray-200 border-gray-300 text-gray-800"
            : "bg-gray-800 border-gray-700 text-gray-200"
        }`}
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">Task Details</h2>

          <button
            onClick={() => navigate("/tasklist")}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
          >
            Back
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-sm opacity-60 font-semibold">Title</p>
            <h3 className="text-xl font-bold">{task.title}</h3>
          </div>

          <div>
            <p className="text-sm opacity-60 font-semibold">Description</p>
            <p className="break-words">{task.description || "No description"}</p>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <p className="text-sm opacity-60 font-semibold">Category</p>
              <p className="font-semibold">{task.category}</p>
            </div>

            <div>
              <p className="text-sm opacity-60 font-semibold">Priority</p>
              <span className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-semibold ${
                task.priority === "high"
                  ? "bg-red-400/20 text-red-500"
                  : task.priority === "medium"
                    ? "bg-yellow-400/20 text-yellow-600"
                    : "bg-green-400/20 text-green-600"
              }`}>
                {task.priority}
              </span>
            </div>

            <div>
              <p className="text-sm opacity-60 font-semibold">Date</p>
              <p>{task.date }</p>
            </div>

            <div>
              <p className="text-sm opacity-60 font-semibold">Due Time</p>
              <p className="text-sm">{task.dueTime || "Not filled"}</p>
            </div>
          </div>

          <div>
            <p className="text-sm opacity-60 font-semibold">Status</p>
            <p className="font-semibold">{task.status}</p>
          </div>
        </div>
      </div>
    </div>
  );
}