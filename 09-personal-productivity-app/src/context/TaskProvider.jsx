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
    const [category, setCategory] = useState("");
    const categories = [
    "study",
    "work",
    "health",
    "personal",
    "other"
  ]
    
    const [archiveTask, setArchiveTask] = useState(() => {
      const archiveSaved = localStorage.getItem("archiveTasks")
      return archiveSaved ? JSON.parse(archiveSaved) : []
    });

    const [trashTask, setTrashTask] = useState(() => {
      const trashTasks = localStorage.getItem("trashtask")
      return trashTasks ? JSON.parse(trashTasks) : []
    })

      useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks))
      })

      useEffect(() => {
        localStorage.setItem("archiveTasks", JSON.stringify(archiveTask))
      }, [archiveTask])

      useEffect(() => {
        localStorage.setItem("trashtask", JSON.stringify(trashTask))
      },[trashTask]);

    const addTask = (newTask) => {
        setTasks((prevTask) => [...prevTask, newTask])
    }

  return (
    <TaskContext.Provider value={{tasks, addTask, setTasks, archiveTask, setArchiveTask, trashTask, setTrashTask, category, setCategory, categories}}>
        {children}
    </TaskContext.Provider>
  )
}
export {TaskContext}
