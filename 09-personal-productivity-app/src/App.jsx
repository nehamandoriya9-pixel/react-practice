import React, { useContext } from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './components/dashboard/Dashboard'
import Login from "./Page/login/Login"
import SignUp from './Page/signup/SignUp'
import { AuthContext } from './context/AuthProvider'
import ProtectedRoute from './Page/protectedRoute/ProtectedRoute'
import TaskForm from './components/tasks/TaskForm'
import TaskList from './components/tasks/TaskList'
import TaskCard from './components/tasks/TaskCard'
import ArchiveTask from './components/tasks/ArchiveTask'
import TrashTask from './components/tasks/TrashTask'

export default function App() {
  
  return (
    <div>
      <Routes>
        <Route path='/dashboard' element={
          <ProtectedRoute>
            <Dashboard />
            </ProtectedRoute>}/>
        <Route path='/login' element={<Login />}/>
        <Route path='/' element={<SignUp />}/>
        <Route path='/taskform' element={<TaskForm />} />
        <Route path='/tasklist' element={<TaskList />}/>
        <Route path='/taskcard' element={<TaskCard />}/>
        <Route path='/archivetask' element={<ArchiveTask />}/>
        <Route path='/trashtask' element={<TrashTask />}/>
      </Routes>
    </div>
  )
}
