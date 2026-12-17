import React, { useContext, useState } from "react";
import { ThemeContext } from "../context/ThemeProvider";
import { AiFillCaretDown } from "react-icons/ai";
import { IoFlashOutline } from "react-icons/io5";

export default function Calculator() {
  const { darkMode } = useContext(ThemeContext);
  const [angleMode, setAngleMode] = useState("DEG");
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const buttons = [
    "inv",
    // "Rad",
    "x!",
    "(",
    ")",
    "C",
    "⌫",
    "ln",
    "sin",
    "%",
    "7",
    "8",
    "9",
    "÷",
    "log",
    "cos",
    "√",
    "4",
    "5",
    "6",
    "×",
    "^",
    "tan",
    "1/x",
    "1",
    "2",
    "3",
    "−",
    "Exp",
    "π",
    "e",
    "0",
    ".",
    "=",
    "+",
  ];

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
    } else if (value === "sin") {
      setInput((prev) => prev + "sin(");
    } else if (value >= "0" && value <= "9") {
      setInput((prev) => prev + value);
    } else if (value == "cos") {
      setInput((prev) => prev + "cos(");
    } else if (value === "tan") {
      setInput((prev) => prev + "tan(");
    } else if (value === "log") {
      setInput((prev) => prev + "log(");
    } else if (value === "inv"){
      setInput((prev) => prev + "inv")
    }
    else if (value === ")") {
      setInput((prev) => prev + ")");
    } else if ([".", "+", "−", "^", "×", "√", "÷", "%"].includes(value)){
      setInput((prev) => prev + value)
    } else if (value === "⌫"){
      setInput((prev) => {
        if (prev.endsWith("sin(") || prev.endsWith("cos(") || prev.endsWith("tan(") || prev.endsWith("log(")) {
          return prev.slice(0, -4)
        } else if (prev.endsWith("inv")){
          return prev.slice(0, -3)
        }
        return prev.slice(0, -1) })
        console.log("number")
        // setInput("")
    }
    // setInput("")
  };

  const handleCalculate = () => {

  }

  return (
    <div>
      <div
        className={`h-screen pt-25 flex flex-col overflow-y-auto ${darkMode ? "bg-olive-300" : "bg-olive-800"}`}
      >
        <h2
          className={`mx-6 text-2xl font-bold ${darkMode ? "text-olive-900" : "text-olive-200"}`}
        >
          Scientific Calcultor
        </h2>
        <p
          className={`mx-6 text-sm ${darkMode ? "text-olive-900" : "text-olive-200"}`}
        >
          Calculate. Explore. Discover.
        </p>
        <div className="sm:flex sm:gap-2">
          <div
            className={`mx-6 w-76 mt-10 p-2 sm:w-90 shadow-md rounded-md space-y-3 ${darkMode ? "bg-olive-400" : "bg-olive-900"}`}
          >
            <div className={`flex justify-end gap-2`}>
              <select
                value={angleMode}
                className={`flex gap-2 p-1 text-sm rounded-2xl shadow border backdrop-blur-md transition-all ${
                  darkMode
                    ? "bg-olive-400/10 border-olive-300/30 text-olive-900"
                    : "bg-white/10 border-white/20 text-white"
                }`}
                onChange={(e) => setAngleMode(e.target.value)}
              >
                <option value="">DEG</option>
                <option value="rad">RAD</option>
              </select>
            </div>
            <div>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className={`flex gap-2 p-1 text-sm rounded-md text-end w-72 sm:w-86 h-16 shadow border backdrop-blur-md transition-all ${
                  darkMode
                    ? "bg-olive-300/10 border-olive-300/30 text-olive-900"
                    : "bg-white/10 border-white/20 text-white"
                }`}
              />
            </div>
            <div className="grid grid-cols-5 gap-2 p-1 sm:mt-10 ">
              {buttons.map((value, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (value === "="){
                      handleCalculate()
                    } else {
                      handleClick(value)
                    }
                    
                  }}
                  className={`flex gap-x-3 text-center justify-center p-1 text-sm font-bold rounded-md shadow border backdrop-blur-md transition-all ${
                    darkMode
                      ? "bg-olive-300/10 border-olive-300/30 text-olive-900/90 hover:bg-olive-300/90"
                      : "bg-white/10 border-white/20 text-white/90 hover:bg-olive-100/60"
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <div
              className={`mx-6 w-76 mt-10 p-2 h-50 shadow-md rounded-md space-y-3 ${darkMode ? "bg-olive-400" : "bg-olive-900"}`}
            >
              <h2
                className={`flex gap-2 mx-4 font-bold ${darkMode ? "text-olive-900" : "text-olive-200"}`}
              >
                <IoFlashOutline className=" text-yellow-400 h-6 w-6" />
                Quick Functions
              </h2>
            </div>
            <div
              className={`mx-6 w-76  p-2 h-50 shadow-md rounded-md space-y-3 ${darkMode ? "bg-olive-400" : "bg-olive-900"}`}
            >
              <h2
                className={`flex gap-2 mx-4 font-bold ${darkMode ? "text-olive-900" : "text-olive-200"}`}
              >
                <IoFlashOutline className=" text-yellow-400 h-6 w-6" />
                Quick Functions
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
