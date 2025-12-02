import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

const AnalysisProgressPage = ({ onFinish }) => {
    const navigate=useNavigate()
  const [progress, setProgress] = useState(0);

  // Simulasi proses analisis berjalan (0% -> 100%)
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Kecepatan tambah progres (random biar terlihat alami)
        return prevProgress + Math.floor(Math.random() * 5) + 1; 
      });
    }, 200); // Update setiap 200ms

    return () => clearInterval(timer);
  }, []);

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

      {/* 2. AREA GAMBAR (Sama dengan halaman preview) */}
      <div className="flex flex-col items-center mb-8">
        {/* Container Beige */}
        <div className="w-64 h-64 md:w-80 md:h-80 bg-[#e6e4d5] rounded-lg shadow-md flex items-center justify-center overflow-hidden p-8 mb-4">
          {/* Ikon Tulang / Placeholder Gambar */}
          <img 
            src="FotoAnalysis.jpg" 
            alt="Analyzing X-Ray" 
            className="w-full h-full object-contain opacity-80 mix-blend-multiply animate-pulse" 
            // animate-pulse memberikan efek 'berdenyut' saat loading
          />
        </div>
        
        {/* Teks Status */}
        <p className="text-[#8ab4f8] font-serif font-bold text-sm md:text-base tracking-wide animate-bounce">
          gambar sedang di analisis...
        </p>
      </div>

      {/* 3. KARTU PROGRES (Kotak Biru Lebar) */}
      <div className="w-full max-w-4xl bg-[#9bf6ff] rounded-xl shadow-md p-6 md:p-8 mb-8 border border-blue-200">
        
        {/* Header Progres & Persentase */}
        <div className="flex justify-between items-center mb-4">
          <span className="font-serif font-bold text-lg md:text-xl text-black">
            Progres Analisis
          </span>
          <span className="font-serif font-bold text-lg md:text-xl text-black">
            {Math.min(progress, 100)}%
          </span>
        </div>

        {/* Progress Bar Track */}
        <div className="w-full h-4 bg-gray-300/60 rounded-full overflow-hidden">
          {/* Progress Bar Fill (Animasi Lebar) */}
          <div 
            className="h-full bg-[#399ca5] transition-all duration-300 ease-out rounded-full"
            style={{ width: `${Math.min(progress, 100)}%` }}
          ></div>
        </div>

      </div>

      {/* 4. TOMBOL SELESAI */}
      {/* Tombol hanya muncul/aktif jika progress sudah 100% */}
      <div className="h-12"> {/* Spacer agar layout tidak lompat */}
        {progress >= 100 && (
            <button 
            onClick={()=>navigate('/')}
            className="bg-[#399ca5] hover:bg-[#2d7a81] text-white font-serif font-bold py-2 px-10 rounded-lg shadow-md transition-all transform hover:scale-105"
            >
            Selesai
            </button>
        )}
      </div>

    </div>
  )
}

export default AnalysisProgressPage
