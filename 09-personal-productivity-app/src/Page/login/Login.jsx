import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthProvider';

export default function Login() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    userName: "",
    email: "",
    password: "",
    confirmPassword: ""
  })
  const {login} = useContext(AuthContext);
  const [error, setError] = useState("")

  const handleSubmit = async(e) => {
    e.preventDefault();
    setError("");
    const ok = await login(data.email, data.password);
    if (ok) {
      navigate("/dashboard")
    } else {
      setError("Invalid Email and password")
    }
  }
  return (
     <div className='bg-gray-900 min-h-screen justify-center flex items-center'>
      <div className='bg-gray-800 p-2 rounded-md shadow-md space-y-8 w-100'>
        <h2 className='text-gray-200 font-bold text-2xl text-center'>Login</h2>
        <div>
          <form action="" onSubmit={handleSubmit}>
            <div className='space-y-3'>
            <div className='space-x-3'>
            <label htmlFor="" className='font-bold text-gray-200 mx-2'>Email: </label>
            <input 
            type="email" 
            value={data.email}
            onChange={(e) => setData({...data, email: e.target.value})}
            placeholder='Enter Your Email...'
            className='bg-gray-900 p-1 rounded-md shadow-md text-gray-300 outline-none border border-gray-700'/>
            </div>
             <div className='space-x-3'>
            <label htmlFor="" className='font-bold text-gray-200 mx-2'>Password: </label>
            <input 
            type="password"
            value={data.password}
            onChange={(e) => setData({...data, password: e.target.value})} 
            placeholder='Enter Your password...'
            className='bg-gray-900 p-1 rounded-md shadow-md text-gray-300 outline-none border border-gray-700'/>
            </div>
             <div className='space-x-3 '>
            <label htmlFor="" className='font-bold text-gray-200 mx-2'>Confirm Password: </label>
            <input 
            type="password"
            value={data.confirmPassword}
            onChange={(e) => setData({...data, confirmPassword: e.target.value})}
            placeholder='Enter Your password...'
            className='bg-gray-900 p-1 rounded-md shadow-md text-gray-300 outline-none border border-gray-700'/>
            </div>
            <div className='space-x-3'>
            <button
            type='submit' 
            className='bg-gray-900 p-2 rounded-md shadow-md text-gray-200 font-bold mx-2'
            >Login</button>
            <span className='text-gray-200 font-bold'>Create Your Account ? </span>
            <button 
            className='bg-gray-900 p-2 rounded-md shadow-md text-gray-200 font-bold mx-2'
            onClick={() => navigate("/")}>SignUp</button>
            </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
