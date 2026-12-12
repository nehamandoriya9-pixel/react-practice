import React from 'react'
import { useContext } from 'react'
import { TaskContext } from '../../context/TaskProvider'
import { ThemeContext } from '../../context/ThemeProvider';
import { useNavigate } from 'react-router-dom';

export default function TrashTask() {
    const {trashTask, setTasks, setArchiveTask,  setTrashTask, tasks, archiveTask} = useContext(TaskContext);
    const {darkMode} = useContext(ThemeContext);
    const navigate = useNavigate();
    console.log(trashTask)

    const handleRestore = (id) => {
      console.log("called")
      const restoreItem = trashTask.find((item) => item.id === id);
      console.log("restireItem", restoreItem)
      if (!restoreItem) return ;
      if (restoreItem.previousLocation === "tasks") {
        const findTask = tasks.find((item) => item.id == id);
        if (!findTask) {
          setTasks((prev) => [...prev, restoreItem])
        } 
        console.log("setTasks", setTasks)
      } else if (restoreItem.previousLocation === "archive") {
        const findArchive = archiveTask.find((item) => item.id === id)
        if (!findArchive) {
          setArchiveTask((prev) => [...prev, restoreItem])
        }
      }
      const updatedTask = trashTask.filter((item) => item.id!== id)
       setTrashTask(updatedTask)
    }
  return (
     <div
      className={`min-h-screen p-6 md:p-10 ${
        darkMode ? "bg-gray-100" : "bg-gray-950"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
    <button 
    onClick={() => navigate("/dashboard")}
    className={`text-sm font-semibold tracking-widest uppercase mb-2 ${
              darkMode ? "text-gray-600 bg-gray-300 p-2" : "text-gray-200 bg-gray-800"
            }`}>
            Back
          </button>
          <p
            className={`text-sm font-semibold tracking-widest uppercase mb-2 ${
              darkMode ? "text-blue-600" : "text-blue-400"
            }`}
          >
            Task Management
          </p>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1
                className={`text-3xl md:text-4xl font-bold ${
                  darkMode ? "text-gray-900" : "text-white"
                }`}
              >
                Trash Tasks
              </h1>

              <p
                className={`mt-2 text-sm ${
                  darkMode ? "text-gray-500" : "text-gray-400"
                }`}
              >
                Manage and organize your trash tasks.
              </p>
            </div>

            <div
              className={`px-5 py-3 rounded-xl border shadow-sm ${
                darkMode
                  ? "bg-white border-gray-200"
                  : "bg-gray-900 border-gray-800"
              }`}
            >
              <p className="text-xs text-gray-500 font-medium">
                Total trash
              </p>
              <p
                className={`text-2xl font-bold ${
                  darkMode ? "text-gray-900" : "text-white"
                }`}
              >
                {trashTask?.length || 0}
              </p>
            </div>
          </div>
        </div>
        {!trashTask || trashTask.length === 0 ? (
          <div
            className={`min-h-[350px] flex flex-col justify-center items-center rounded-2xl border border-dashed ${
              darkMode
                ? "bg-white border-gray-300"
                : "bg-gray-900 border-gray-700"
            }`}
          >
            <div className="text-5xl mb-4">📦</div>

            <h2
              className={`text-xl font-bold ${
                darkMode ? "text-gray-800" : "text-gray-200"
              }`}
            >
              No Archived Tasks
            </h2>

            <p className="text-sm text-gray-500 mt-2 text-center px-4">
              Your archived tasks will appear here.
            </p>
          </div>
        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {trashTask.map((item) => (
              <div
                key={item.id}
                className={`p-6 rounded-2xl border shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  darkMode
                    ? "bg-white border-gray-200 text-gray-800"
                    : "bg-gray-900 border-gray-800 text-gray-200"
                }`}
              >
                <div className="flex justify-between items-start gap-3 mb-4">
                  <h2 className="text-lg font-bold break-words">
                    {item.title}
                  </h2>

                  <span
                    className={`shrink-0 text-xs font-bold px-3 py-1 rounded-full ${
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
                <p
                  className={`text-sm mb-5 leading-relaxed break-words line-clamp-2 ${
                    darkMode ? "text-gray-500" : "text-gray-400"
                  }`}
                >
                  {item.description || "No description available"}
                </p>

                <div
                  className={`border-t pt-4 space-y-3 text-sm ${
                    darkMode ? "border-gray-200" : "border-gray-700"
                  }`}
                >
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-500">Category</span>
                    <span className="font-semibold">{item.category || "N/A"}</span>
                  </div>

                  <div className="flex justify-between gap-2">
                    <span className="text-gray-500">Date</span>
                    <span className="font-semibold">{item.date || "N/A"}</span>
                  </div>

                  <div className="flex justify-between gap-2">
                    <span className="text-gray-500">Due Time</span>
                    <span className="font-semibold">{item.dueTime || "N/A"}</span>
                  </div>

                  <div className="flex justify-between gap-2">
                    <span className="text-gray-500">Status</span>
                    <span
                      className={`font-semibold capitalize ${
                        item.status === "completed"
                          ? "text-green-500"
                          : "text-yellow-500"
                      }`}
                    >
                      {item.status || "N/A"}
                    </span>
                  </div>
                </div>
                <div
                  className={`flex justify-between gap-3 mt-6 pt-4 border-t ${
                    darkMode ? "border-gray-200" : "border-gray-700"
                  }`}
                >
                  <button
                    onClick={() => handlePermentalyDelete(item.id)}
                    className="flex-1 py-2 rounded-lg border border-red-400/30 bg-red-400/10 text-red-500 font-semibold hover:bg-red-500 hover:text-white transition-all"
                  >
                    Permantly Delete
                  </button>

                  <button
                    onClick={() => handleRestore(item.id)}
                    className="flex-1 py-2 rounded-lg border border-blue-400/30 bg-blue-400/10 text-blue-500 font-semibold hover:bg-blue-500 hover:text-white transition-all"
                  >
                    Restore
                  </button>
                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  )
}
