import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const LoginPage = () => {
  const navigate= useNavigate()
  return (
    <div className="min-h-screen w-full bg-[#eef8ff] flex flex-col items-center justify-center relative">
      
      {/* TOMBOL KEMBALI (Back Arrow) */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10">
        <button 
          className="text-black hover:text-gray-700 transition-colors focus:outline-none"
          onClick={() => window.history.back()} // Contoh fungsi kembali
        >
          {/* Ikon Panah Melengkung */}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="w-8 h-8 md:w-10 md:h-10"
          >
            <path d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
          </svg>
        </button>
      </div>

      {/* CONTAINER FORM */}
      <div className="flex flex-col items-center w-full max-w-sm px-4">

        {/* AVATAR USER */}
        <div className="mb-10">
          <div className="w-24 h-24 md:w-28 md:h-28 bg-[#06506d] rounded-full flex items-center justify-center shadow-sm">
            {/* Ikon Orang Putih */}
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              className="w-14 h-14 md:w-16 md:h-16 text-white"
            >
              <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        {/* FORM INPUTS */}
        <form className="w-full flex flex-col gap-4">
          
          {/* Input Username */}
          <input 
            type="text" 
            placeholder="Username" 
            className="w-full py-2.5 px-6 rounded-xl border border-blue-200 bg-[#eef8ff] text-black placeholder-black font-serif font-bold text-center focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 shadow-sm transition-all"
          />

          {/* Input Password */}
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full py-2.5 px-6 rounded-xl border border-blue-200 bg-[#eef8ff] text-black placeholder-black font-serif font-bold text-center focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 shadow-sm transition-all"
          />

          {/* Checkbox Remember Me */}
          <div className="flex items-center gap-2 mt-1 pl-1">
            <input 
              type="checkbox" 
              id="remember" 
              className="w-4 h-4 border-gray-400 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <label htmlFor="remember" className="text-sm font-serif font-bold text-gray-800 cursor-pointer">
              Remember me
            </label>
          </div>

          {/* Tombol LOGIN */}
          <button  onClick={()=>navigate('/')}
            type="submit" 
            className="w-full mt-6 bg-[#2faab5] hover:bg-[#258a93] text-white font-serif font-bold py-2.5 rounded-lg shadow-md transition-colors tracking-wide uppercase"
          >
            Login
          </button>

        </form>

      </div>
    </div>
  )
}

export default LoginPage
