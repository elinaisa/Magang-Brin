import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate= useNavigate()
  return (
    <nav className="w-full bg-[#eef8ff] px-6 py-4 flex items-center justify-between shadow-sm border-b border-blue-100">
      
      {/* BAGIAN KIRI: Logo */}
      <div className="flex items-center gap-3">
        {/* Ikon Kotak Teal dengan Plus Putih */}
        <div className="w-9 h-9 bg-[#5aaeb8] rounded-md flex items-center justify-center shadow-sm">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-6 w-6 text-white" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor" 
            strokeWidth={4} // Membuat garis lebih tebal
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </div>
        
        {/* Teks Logo */}
        <span className="text-xl font-bold text-gray-900 tracking-tight">
          OrthoDx
        </span>
      </div>

      {/* BAGIAN TENGAH: Menu Links */}
      {/* Menggunakan hidden md:flex agar responsif (hilang di mobile) */}
      <div className="hidden md:flex gap-12 absolute left-1/2 transform -translate-x-1/2">
        <a onClick={()=>navigate('/Feotures')} href="#" className="font-bold text-black hover:text-[#5aaeb8] transition-colors">
          Fitur
        </a>
        <a href="#" className="font-bold text-black hover:text-[#5aaeb8] transition-colors">
          Cara kerja
        </a>
      </div>

      {/* BAGIAN KANAN: Tombol Sign */}
      <div>
        <button onClick={()=>navigate('/login')} className="bg-white border-2 border-[#5aaeb8] px-4 py-1.5 rounded-[4px] flex items-center gap-2 shadow-sm hover:bg-gray-50 transition-colors">
          <span className="font-bold text-black text-sm tracking-wide">
            SIGN
          </span>
          {/* Ikon Segitiga Merah Terbalik */}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="currentColor" 
            className="w-4 h-4 text-red-600"
          >
            <path fillRule="evenodd" d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      
    </nav>
  )
}

export default Navbar
