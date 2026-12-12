import React, { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeProvider";
import { FaRegCircle, FaCheckCircle } from "react-icons/fa";
import { MdEditSquare } from "react-icons/md";
import { IoMdArchive } from "react-icons/io";
import { AiFillDelete } from "react-icons/ai";
import { CiMenuKebab } from "react-icons/ci";
import { useState } from "react";
import { TaskContext } from "../../context/TaskProvider";

export default function TaskCard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const { tasks, setTasks, setArchiveTask } = useContext(TaskContext);
  const [isEditing, setIsEditing] = useState(false);

  const { darkMode } = useContext(ThemeContext);
  const taskId = location.state?.existingItem?.id;
  const task = tasks.find((item) => item?.id === taskId);
  console.log("task", task);
  const [editTitle, setEditTitle] = useState(task?.title || "");
  const [editDescription, setEditdescription] = useState(
    task?.description || "",
  );
  const [editCategory, setEditCategory] = useState(task?.category || "");
  const [editStatus, setEditStatus] = useState(task?.status || "");
  const [editPriority, setEditPriority] = useState(task?.priority || "");
  const [editDate, setEditDate] = useState(task?.date || "");
  const [editDueTime, setEditDueTime] = useState(task?.dueTime || "");
  const [isEditStatus, setIsEditStatus] = useState(false);

  if (!task) {
    return (
      <div
        className={`min-h-screen flex justify-center items-center ${
          darkMode ? "bg-gray-300" : "bg-gray-900"
        }`}
      >
        <button
          onClick={() => navigate("/dashboard")}
          className="px-4 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
        >
          Back
        </button>
        <p className={darkMode ? "text-gray-800" : "text-gray-200"}>
          Task not found.
        </p>
      </div>
    );
  }

  const handleEditSave = (id) => {
    console.log("Called", id);
    const updatedTask = tasks.map((item) =>
      item.id === id
        ? {
            ...item,
            title: editTitle,
            description: editDescription,
            category: editCategory,
            priority: editPriority,
            date: editDate,
            dueTime: editDueTime,
            status: editStatus,
          }
        : item,
    );
    setTasks(updatedTask);
    setIsEditing(false);
  };

  const handleEdit = () => {
    setEditTitle(task.title || "");
    setEditdescription(task.description || "");
    setEditCategory(task.category || "");
    setEditStatus(task.status || "");
    setEditPriority(task.priority || "");
    setEditDate(task.date || "");
    setEditDueTime(task.dueTime || "");

    setIsEditing(true);
  };

  const handleDelete = (id) => {
    console.log("Called", id);
    const deletedTask = tasks.filter((item) => item.id !== id);
    console.log(deletedTask);
    setTasks(deletedTask);
    navigate("/tasklist");
  };

  const handleArchive = (id) => {
    console.log("called");
    const archiveItem = tasks.find((item) => item.id === id);
    console.log("archiveItem", archiveItem);
    if (archiveItem) {
      setArchiveTask((prev) => [...prev, archiveItem]);
      console.log("setArchive", setArchiveTask);
    }
    setTasks((prev) => prev.filter((item) => item.id !== id));
    // navigate("/archivetask")
  };

  const handleStatus = () => {
    setIsEditStatus(!isEditStatus);
    setEditStatus(task.status);
    setShowMenu(false);
  };

  const handleSaveStatus = (id) => {
    const updatedStatus = tasks.map((item) =>
      item.id === id
        ? {
            ...item,
            status: editStatus,
          }
        : item,
    );

    setTasks(updatedStatus);
    setIsEditStatus(false);
  };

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
            {isEditing ? (
              <textarea
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className={`rounded-md shadow-md border font-bold ${darkMode ? "bg-gray-400/40 border-gray-300" : "bg-gray-700 border-gray-600"}`}
              />
            ) : (
              <h3 className="text-xl font-bold">{task.title}</h3>
            )}
          </div>

          <div>
            <p className="text-sm opacity-60 font-semibold">Description</p>
            {isEditing ? (
              <textarea
                value={editDescription}
                onChange={(e) => setEditdescription(e.target.value)}
                className={`rounded-md shadow-md border font-bold ${darkMode ? "bg-gray-400/40 border-gray-300" : "bg-gray-700 border-gray-600"}`}
              />
            ) : (
              <p className="break-words">
                {task.description || "No description"}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <p className="text-sm opacity-60 font-semibold">Category</p>
              {isEditing ? (
                <select
                  name=""
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  id=""
                  className={`rounded-md shadow-md border font-bold p-2 ${darkMode ? "bg-gray-400/40 border-gray-300" : "bg-gray-700 border-gray-600"}`}
                >
                  <option value="">Select category</option>
                  <option value="study">Study</option>
                  <option value="work">Work</option>
                  <option value="personal">Personal</option>
                  <option value="health">Health</option>
                  <option value="other">Other</option>
                </select>
              ) : (
                <p className="font-semibold">{task.category}</p>
              )}
            </div>

            <div>
              <p className="text-sm opacity-60 font-semibold">Priority</p>
              {isEditing ? (
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setEditPriority("low")}
                    className={`p-1 rounded-xl shadow-md w-13 font-bold border ${editPriority === "low" ? "bg-green-400/20 text-green-900 border-green-400/30" : "bg-green-400/20 text-green-600 border-green-400/30"}`}
                  >
                    Low
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditPriority("medium")}
                    className={`border p-1 rounded-xl shadow-md font-bold ${editPriority === "medium" ? "bg-yellow-400/20 text-yellow-800  border-yellow-400/30" : "bg-yellow-400/20 text-yellow-600 border border-yellow-400/30"}`}
                  >
                    Medium
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditPriority("high")}
                    className={`border p-1 rounded-xl shadow-md w-13 font-bold ${editPriority === "high" ? "bg-red-400/20 text-red-900 border-red-400/30" : "bg-red-400/20 text-red-600  border-red-400/30"}`}
                  >
                    High
                  </button>
                </div>
              ) : (
                <span
                  className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-semibold ${
                    task.priority === "high"
                      ? "bg-red-400/20 text-red-500"
                      : task.priority === "medium"
                        ? "bg-yellow-400/20 text-yellow-600"
                        : "bg-green-400/20 text-green-600"
                  }`}
                >
                  {task.priority}
                </span>
              )}
            </div>

            <div>
              <p className="text-sm opacity-60 font-semibold">Date</p>
              {isEditing ? (
                <input
                  type="date"
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  className={`rounded-md shadow-md border font-bold p-2 ${darkMode ? "bg-gray-400/40 border-gray-300" : "bg-gray-700 border-gray-600"}`}
                />
              ) : (
                <p>{task.date}</p>
              )}
            </div>

            <div>
              <p className="text-sm opacity-60 font-semibold">Due Time</p>
              {isEditing ? (
                <input
                  type="time"
                  value={editDueTime}
                  onChange={(e) => setEditDueTime(e.target.value)}
                  className={`rounded-md shadow-md border font-bold p-2 ${darkMode ? "bg-gray-400/40 border-gray-300" : "bg-gray-700 border-gray-600"}`}
                />
              ) : (
                <p className="text-sm">{task.dueTime || "Not filled"}</p>
              )}
            </div>
          </div>

          <div>
            <p className="text-sm opacity-60 font-semibold">Status</p>
            {isEditStatus && (
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
                className={`rounded-md shadow-md border font-bold p-2 ${darkMode ? "bg-gray-400/40 border-gray-300" : "bg-gray-700 border-gray-600"}`}
              >
                <option value="">Select status</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            )}
            {isEditing ? (
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
                className={`rounded-md shadow-md border font-bold p-2 ${darkMode ? "bg-gray-400/40 border-gray-300" : "bg-gray-700 border-gray-600"}`}
              >
                <option value="">Select status</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            ) : (
              <p className="font-semibold">
                {!isEditStatus ? task.status : ""}
              </p>
            )}
          </div>
          <div>
            {isEditing && (
              <div className="justify-between flex">
                <button
                  onClick={() => handleEditSave(task.id)}
                  className={`rounded-md shadow-md border font-bold p-2 ${darkMode ? "bg-gray-400/40 border-gray-300" : "bg-gray-700 border-gray-600"}`}
                >
                  Save
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className={`rounded-md shadow-md border font-bold p-2 text-red-600 ${darkMode ? "bg-red-400/40 border-red-300" : "bg-red-700 border-red-600"}`}
                >
                  Cancle
                </button>
              </div>
            )}
            {isEditStatus && (
              <div className="justify-between flex">
                <button
                  onClick={() => handleSaveStatus(task.id)}
                  className={`rounded-md shadow-md border font-bold p-2 ${darkMode ? "bg-gray-400/40 border-gray-300" : "bg-gray-700 border-gray-600"}`}
                >
                  Save
                </button>
                <button
                  onClick={() => setIsEditStatus(false)}
                  className={`rounded-md shadow-md border font-bold p-2 text-red-600 ${darkMode ? "bg-red-400/40 border-red-300" : "bg-red-700 border-red-600"}`}
                >
                  Cancle
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="mt-10 flex gap-10 justify-between">
          <h2 className="text-sm font-light flex gap-2">
            {task.status === "pending" ? (
              <FaRegCircle className="text-blue-500 mt-1" />
            ) : (
              <FaCheckCircle className="text-green-600 mt-1" />
            )}{" "}
            Mark {task.status}
          </h2>
          <div className="gap-1 flex">
            <button
              title="Edit Task"
              onClick={handleEdit}
              className={`rounded-md shadow-md p-2 font-bold border ${darkMode ? "bg-gray-400/40 text-gray-950 border-gray-200" : "bg-gray-700/40 border-gray-700"}`}
            >
              <MdEditSquare />
            </button>
            <button
              onClick={() => handleArchive(task.id)}
              title="Archive Task"
              className={`rounded-md shadow-md p-2 font-bold border ${darkMode ? "bg-gray-400/40 text-gray-950 border-gray-200" : "bg-gray-700/40 border-gray-700"}`}
            >
              <IoMdArchive />
            </button>
            <button
              title="Delete Task"
              onClick={() => handleDelete(taskId)}
              className={`rounded-md shadow-md p-2 font-bold border ${darkMode ? "bg-gray-400/40 text-gray-950 border-gray-200" : "bg-gray-700/40 border-gray-700"}`}
            >
              <AiFillDelete />
            </button>
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className={`rounded-md shadow-md p-2 font-bold border ${darkMode ? "bg-gray-400/40 text-gray-950 border-gray-200" : "bg-gray-700/40 border-gray-700"}`}
              >
                <CiMenuKebab />
              </button>
              {showMenu && (
                <div
                  className={`absolute right-0 bottom-13 z-20 w-32 rounded-lg shadow-md border p-2 space-y-1 ${darkMode ? "bg-gray-400/40 border-gray-200" : "bg-gray-600/40 border-gray-600"}`}
                >
                  <button
                    onClick={handleStatus}
                    className={`w-full text-left px-3 py-2 rounded-md font-bold border ${darkMode ? "bg-gray-100/40  border-gray-200 hover:bg-gray-200" : "bg-gray-500/40  border-gray-500 hover:bg-gray-500"}`}
                  >
                    Status
                  </button>

                  <button
                    className={`w-full text-left px-3 py-2 rounded-md font-bold border ${darkMode ? "bg-gray-100/40  border-gray-200 hover:bg-gray-200" : "bg-gray-500/40  border-gray-500 hover:bg-gray-500"}`}
                  >
                    Duplicate
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
