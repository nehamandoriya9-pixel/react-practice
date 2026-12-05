import React, { createContext } from 'react'
import { useState, useEffect } from 'react';
const TaskContext = createContext();

export default function TaskProvider({children}) {
    const [tasks, setTasks] = useState(() => {
        try {
          const saved = localStorage.getItem("tasks")
          return saved ? JSON.parse(saved) : []
        } catch (error) {
          console.log("Error to find task: ", error)
          return null
        }
      })
      useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks))
      })

    const addTask = (newTask) => {
        setTasks((prevTask) => [...prevTask, newTask])
    }

  return (
    <TaskContext.Provider value={{tasks, addTask, setTasks}}>
        {children}
    </TaskContext.Provider>
  )
}
export {TaskContext}
