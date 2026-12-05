import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthProvider';

export default function SignUp() {
  const [data, setData] = useState({
    userName: "",
    email: "",
    password: "",
    confirmPassword: ""
  })
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const {signup } = useContext(AuthContext);

  const handleSignUp = async(e) => {
    e.preventDefault();
    setError("")
    const ok = await signup(data.userName, data.email, data.password)
    console.log("calledd: ",ok)
    if (ok) {
      navigate("/dashboard")
      
    } else {
      setError("Invaild email or password")
    }
  }

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/login")
  }

  return (
    <div className='bg-gray-900 min-h-screen justify-center flex items-center'>
      <div className='bg-gray-800 p-2 rounded-md shadow-md space-y-8 w-100'>
        <h2 className='text-gray-200 font-bold text-2xl text-center'>SignUp</h2>
        <div>
          <form action="" onSubmit={handleSignUp}>
            <div className='space-y-3'>
              <div className='space-x-3'>
            <label htmlFor="" className='font-bold text-gray-200 mx-2'>UserName: </label>
            <input 
            type="text"
            value={data.userName}
            autoComplete="off"
            onChange={(e) => setData({...data, userName: e.target.value})} 
            placeholder='Enter Your Name...'
            className='bg-gray-900 p-1 rounded-md shadow-md text-gray-300 outline-none border border-gray-700'/>
            </div>
            <div className='space-x-3'>
            <label htmlFor="" className='font-bold text-gray-200 mx-2'>Email: </label>
            <input 
            type="email" 
            value={data.email}
            onChange={(e) => setData({...data, email: e.target.value})}
            placeholder='Enter Your Email...'
            // autoComplete="off"
            className='bg-gray-900 p-1 rounded-md shadow-md text-gray-300 outline-none border border-gray-700'/>
            </div>
             <div className='space-x-3'>
            <label htmlFor="" className='font-bold text-gray-200 mx-2'>Password: </label>
            <input 
            type="password"
            value={data.password}
            onChange={(e) => setData({...data, password: e.target.value})} 
            placeholder='Enter Your password...'
            // autoComplete="off"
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
            >Signup</button>
            <span className='text-gray-200 font-bold'>Already have an account ? </span>
            <button  className='bg-gray-900 p-2 rounded-md shadow-md text-gray-200 font-bold mx-2'
            onClick={handleLogin}>Login</button>
            </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
