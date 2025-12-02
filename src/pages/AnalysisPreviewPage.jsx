import React from 'react'
import { useNavigate } from 'react-router-dom';

const AnalysisPreviewPage = ({ uploadedImage, onStartAnalysis }) => {
    const navigate=useNavigate()
    const defaultImage = "https://cdn-icons-png.flaticon.com/512/2964/2964514.png";
  return (
    <div className="min-h-screen w-full bg-[#eef8ff] flex flex-col items-center justify-center relative px-6">
      
      {/* 1. TOMBOL KEMBALI */}
      <div className="absolute top-6 left-6 md:top-8 md:left-8">
        <button 
          onClick={() => window.history.back()} 
          className="text-black hover:scale-110 transition-transform focus:outline-none"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="3.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="w-8 h-8 md:w-10 md:h-10"
          >
            <path d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
          </svg>
        </button>
      </div>

      {/* 2. AREA GAMBAR PREVIEW */}
      <div className="flex flex-col items-center mb-16">
        
        {/* Container Gambar (Kotak Beige/Krem) */}
        <div className="w-64 h-64 md:w-80 md:h-80 bg-[#e6e4d5] rounded-lg shadow-md flex items-center justify-center overflow-hidden p-8 mb-4">
          <img 
            src="FotoAnalysis.jpg"
            alt="Preview X-Ray" 
            className="w-full h-full object-contain opacity-80 mix-blend-multiply" 
          />
        </div>

        {/* Teks Status Kecil */}
        <p className="text-[#8ab4f8] font-serif font-bold text-sm md:text-base tracking-wide">
          gambar siap di analisis
        </p>
      </div>

      {/* 3. TOMBOL UTAMA: MULAI ANALISIS AI */}
      <button 
        onClick={()=>navigate('/Progress')}
        className="
          w-full max-w-4xl 
          bg-[#9bf6ff] hover:bg-[#80eaff] 
          text-black font-serif font-bold text-xl md:text-2xl 
          py-4 rounded-lg 
          shadow-[0_4px_6px_rgba(0,0,0,0.1)] hover:shadow-lg
          border-b-4 border-[#7ed4db] active:border-b-0 active:translate-y-1
          transition-all duration-200
        "
      >
        Mulai Analisis AI
      </button>

    </div>
  )
}

export default AnalysisPreviewPage
