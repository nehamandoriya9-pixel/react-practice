import React, { useContext, useState } from "react";
import Sidebar from "../sidebar/Sidebar";
import { ThemeContext } from "../../context/ThemeProvider";
import { HiOutlineLightBulb } from "react-icons/hi";
import { HiLightBulb } from "react-icons/hi";
import { AuthContext } from "../../context/AuthProvider";
import { TaskContext } from "../../context/TaskProvider";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function Dashboard() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const { user, isNewUser } = useContext(AuthContext);
  const { tasks } = useContext(TaskContext);
  const [search, setSearch] = useState("");
  const greetings = () => {
    const hours = new Date().getHours();
    if (hours < 12) return "Good Morning";
    if (hours < 17) return "Good Afternoon";
    if (hours < 21) return "Good Evening";

    return "Good Night";
  };

  const filteredTask = tasks.filter((task) =>
    task.title?.toLowerCase().includes(search.toLowerCase())
  );

  const completedTask = filteredTask.filter(
    (task) => task.status === "completed",
  ).length;

  const pendingTask = filteredTask.filter((task) => task.status === "pending").length;

  const dueTask = filteredTask.filter(
    (task) => task.status === "pending" && new Date(task.date) < new Date(),
  ).length;

  const activeTask = filteredTask.filter(
    (task) => task.status === "pending" && new Date(task.date) > new Date(),
  ).length;

  const today = new Date().toISOString().split("T")[0];

  const todayTask = filteredTask.filter((task) => task.date === today);

  const CompletedTodayTask = todayTask.filter(
    (task) => task.status === "completed",
  ).length;

  const progressBar =
    todayTask.length === 0 ? 0 : (CompletedTodayTask / todayTask.length) * 100;
  // console.log("progressBar:", progressBar)

  const todaysTask = filteredTask.filter((task) => task.date === today);

  const upcomingTask = filteredTask
    .filter((task) => task.status === "pending" && task.date > today)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5);

  const currentDate = new Date();

  const day = currentDate.getDay();

  const adjustedDay = day === 0 ? 7 : day;

  const monday = new Date(currentDate);
  monday.setDate(currentDate.getDate() - adjustedDay + 1);
  const mondayDate = monday.toISOString().split("T")[0];
  console.log("Monday:", monday);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  const sundayDate = sunday.toISOString().split("T")[0];
  console.log("Sunday:", sunday);

  const weeklyTask = filteredTask.filter(
    (task) =>
      task.status === "completed" &&
      task.date >= mondayDate &&
      task.date <= sundayDate,
  );

  const weeklyChartData = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thrusday",
    "Friday",
    "Tuesday",
    "Saturday",
    "Sunday",
  ].map((day, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    const dateString = date.toISOString().split("T")[0];

    const completedCount = weeklyTask.filter(
      (task) => task.date === dateString,
    ).length;
    return {
      day: day,
      completed: completedCount,
    };
  });
  return (
    <div
      className={`min-h-screen flex gap-4 ${darkMode ? "bg-gray-300" : "bg-gray-950"}`}
    >
      <Sidebar />

      <div className="flex-1 overflow-y-auto overflow-hidden">
        <div className="flex justify-between items-start p-5">
          <h2
            className={`text-xl font-bold ${darkMode ? "text-gray-800" : "text-gray-200"}`}
          >
            {isNewUser ? greetings() : "Welcome Back"} {user?.userName}!
          </h2>

          <div className="flex gap-3 items-center">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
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
            <span
              className={`p-2 text-center font-bold text-xl ${darkMode ? "bg-gray-200 text-gray-900" : "bg-gray-700  text-gray-200"}`}
            >
              {completedTask} Completed
            </span>
            <span
              className={`p-2 text-center font-bold text-xl ${darkMode ? "bg-gray-200 text-gray-900" : "bg-gray-700  text-gray-200"}`}
            >
              {pendingTask} Pending
            </span>
            <span
              className={`p-2 text-center font-bold text-xl ${darkMode ? "bg-gray-200 text-gray-900" : "bg-gray-700  text-gray-200"}`}
            >
              {dueTask} Overdue
            </span>
            <span
              className={`p-2 text-center font-bold text-xl ${darkMode ? "bg-gray-200 text-gray-900" : "bg-gray-700  text-gray-200"}`}
            >
              {activeTask} Active
            </span>
          </div>
        </div>

        <div
          className={`rounded-md w-269 mx-4 space-y-5 h-100 p-4 overflow-y-auto hide-scrollbar ${darkMode ? "bg-gray-200" : "bg-gray-700"}`}
        >
          <div
            className={`justify-center p-3 rounded-md shadow-md ${darkMode ? "bg-gray-400" : "bg-gray-800"}`}
          >
            <h2
              className={`mx-4 font-bold text-xl ${darkMode ? "text-gray-900" : "text-gray-300"}`}
            >
              Today's Progress
            </h2>
            <div className="mt-4 justify-between flex">
              <h2
                className={`mx-4 font-bold ${darkMode ? "text-gray-900" : "text-gray-300"}`}
              >
                {progressBar}% Completed
              </h2>
              <span
                className={`mx-4 text-sm font-light ${darkMode ? "text-gray-900" : "text-gray-300"}`}
              >
                {CompletedTodayTask} / {todayTask.length} Task
              </span>
            </div>
            <div className="w-60 h-3 rounded-full bg-gray-200 overflow-hidden mx-4 mt-2">
              <div
                className="h-full bg-green-500 rounded-full transition-all duration-500"
                style={{ width: `${progressBar}%` }}
              ></div>
            </div>
          </div>
          <div
            className={`justify-center p-3 rounded-md shadow-md space-y-3  ${darkMode ? "bg-gray-300" : "bg-gray-800"}`}
          >
            <h2
              className={`mx-4 font-bold text-xl ${darkMode ? "text-gray-900" : "text-gray-300"}`}
            >
              Task Chart
            </h2>
            <div
              className={`justify-center p-3 rounded-md shadow-md ${darkMode ? "bg-gray-400" : "bg-gray-900"}`}
            >
              <ResponsiveContainer width="100%" height={350}>
                <BarChart
                  data={weeklyChartData}
                  margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
                  barCategoryGap="25%"
                >
                  {/* <CartesianGrid
      strokeDasharray="3 3"
      vertical={false}
      stroke={darkMode ? "#374151" : "#e5e7eb"}
    /> */}

                  <XAxis
                    dataKey="day"
                    tick={{
                      fill: darkMode ? "#d1d5db" : "#6b7280",
                      fontSize: 12,
                    }}
                  />

                  <YAxis
                    allowDecimals={false}
                    tick={{
                      fill: darkMode ? "#d1d5db" : "#6b7280",
                      fontSize: 12,
                    }}
                  />

                  <Tooltip
                    cursor={false}
                    contentStyle={{
                      backgroundColor: darkMode ? "#1f2937" : "#ffffff",
                      border: "none",
                      borderRadius: "10px",
                      color: darkMode ? "#ffffff" : "#111827",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                    }}
                  />
                  <Bar
                    dataKey="completed"
                    fill={darkMode ? "#818cf8" : "#4f46e5"}
                    radius={[8, 8, 0, 0]}
                    maxBarSize={45}
                    animationDuration={800}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div
            className={`justify-center p-3 rounded-md shadow-md space-y-3  ${darkMode ? "bg-gray-300" : "bg-gray-800"}`}
          >
            <h2
              className={`mx-4 font-bold text-xl ${darkMode ? "text-gray-900" : "text-gray-300"}`}
            >
              Today's Task
            </h2>
            <div
              className={`justify-center p-3 rounded-md shadow-md ${darkMode ? "bg-gray-400" : "bg-gray-900"}`}
            >
              <div className={`grid grid-cols-4 gap-3 p-2`}>
                {todaysTask.map((item) => (
                  <div
                    key={item.id}
                    className={`p-2 rounded-md shadow-md space-y-3 ${darkMode ? "bg-gray-300 text-gray-950" : "bg-gray-800 text-gray-200"}`}
                  >
                    <div className="flex justify-between">
                      <h2 className="font-medium">{item.title}</h2>
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${item.priority === "high" ? "bg-red-400/20 text-red-500" : item.priority === "medium" ? "bg-yellow-400/20 text-yellow-600" : "bg-green-400/20 text-green-600"}`}
                      >
                        {item.priority}
                      </span>
                    </div>
                    <p className="text-sm">{item.description}</p>
                    <p className="text-sm font-bold">
                      Category:{" "}
                      <span className="text-sm font-medium">
                        {item.category}
                      </span>
                    </p>
                    <p className="text-sm font-bold">
                      Date:{" "}
                      <span className="text-sm font-medium">{item.date}</span>
                    </p>
                    <p className="text-sm font-bold">
                      Due Time:{" "}
                      <span className="text-sm font-medium">
                        {item.dueTime}
                      </span>
                    </p>
                    <p className="text-sm font-bold">
                      Status:{" "}
                      <span className="text-sm font-medium">{item.status}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div
            className={`justify-center p-3 rounded-md shadow-md space-y-3  ${darkMode ? "bg-gray-300" : "bg-gray-800"}`}
          >
            <h2
              className={`mx-4 font-bold text-xl ${darkMode ? "text-gray-900" : "text-gray-300"}`}
            >
              Upcoming's task
            </h2>
            <div
              className={`justify-center p-3 rounded-md shadow-md ${darkMode ? "bg-gray-400" : "bg-gray-900"}`}
            >
              {upcomingTask.length === 0 && (
                <div>
                  <h2 className="text-xl font-bold">No Upcoming task</h2>
                </div>
              )}
              <div className={`grid grid-cols-4 gap-3 p-2`}>
                {upcomingTask.map((item) => (
                  <div
                    key={item.id}
                    className={`p-2 rounded-md shadow-md space-y-3 ${darkMode ? "bg-gray-300 text-gray-950" : "bg-gray-800 text-gray-200"}`}
                  >
                    <div className="flex justify-between">
                      <h2 className="font-medium">{item.title}</h2>
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full h-6 ${item.priority === "high" ? "bg-red-400/20 text-red-500" : item.priority === "medium" ? "bg-yellow-400/20 text-yellow-600" : "bg-green-400/20 text-green-600"}`}
                      >
                        {item.priority}
                      </span>
                    </div>
                    <p className="text-sm">{item.description}</p>
                    <p className="text-sm font-bold">
                      Category:{" "}
                      <span className="text-sm font-medium">
                        {item.category}
                      </span>
                    </p>
                    <p className="text-sm font-bold">
                      Date:{" "}
                      <span className="text-sm font-medium">{item.date}</span>
                    </p>
                    <p className="text-sm font-bold">
                      Due Time:{" "}
                      <span className="text-sm font-medium">
                        {item.dueTime}
                      </span>
                    </p>
                    <p className="text-sm font-bold">
                      Status:{" "}
                      <span className="text-sm font-medium">{item.status}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
