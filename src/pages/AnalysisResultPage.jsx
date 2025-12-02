import React from 'react';
import { useNavigate } from 'react-router-dom';

const AnalysisResultPage = () => {
    const navigate=useNavigate()
  return (
    <div className="min-h-screen w-full bg-[#eef8ff] flex flex-col items-center py-10 px-6 relative">
      
      {/* 1. TOMBOL KEMBALI (Pojok Kiri Atas) */}
      <div className="absolute top-6 left-6 md:top-8 md:left-8 z-10">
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

      {/* CONTAINER UTAMA (Flex: Gambar Kiri, Detail Kanan) */}
      <div className="flex flex-col lg:flex-row items-start justify-center gap-10 w-full max-w-6xl mt-10 mb-12">
        
        {/* === KOLOM KIRI: GAMBAR === */}
        <div className="w-full lg:w-1/3 flex justify-center">
          <div className="w-72 h-72 md:w-80 md:h-80 bg-[#e6e4d5] rounded-xl shadow-md flex items-center justify-center overflow-hidden p-6 relative">
            {/* Gambar Tulang / Logo FOTO */}
            {/* Menggunakan URL gambar contoh atau aset lokal Anda */}
            <img 
              src="FotoAnalysis.jpg" // Ganti dengan gambar hasil scan Anda
              alt="Hasil Scan" 
              className="w-full h-full object-contain opacity-80 mix-blend-multiply" 
            />
            
            {/* Dekorasi Sudut (Siku-siku) seperti di gambar */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t-4 border-l-4 border-gray-700 rounded-tl-md"></div>
            <div className="absolute top-4 right-4 w-6 h-6 border-t-4 border-r-4 border-gray-700 rounded-tr-md"></div>
            <div className="absolute bottom-12 left-4 w-6 h-6 border-b-4 border-l-4 border-gray-700 rounded-bl-md"></div>
            <div className="absolute bottom-12 right-4 w-6 h-6 border-b-4 border-r-4 border-gray-700 rounded-br-md"></div>
            
            {/* Teks FOTO di bawah (Simulasi visual) */}
             <div className="absolute bottom-1 flex gap-1">
                <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
             </div>
          </div>
        </div>

        {/* === KOLOM KANAN: HASIL & DETAIL === */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          
          {/* Header Hasil (Hijau) */}
          <div className="text-center lg:text-left">
            <h2 className="text-xl md:text-2xl font-bold font-serif text-[#00ff00] flex items-center justify-center lg:justify-start gap-2 mb-4 drop-shadow-sm tracking-wide">
              {/* Icon Checkbox Hijau */}
              <span className="bg-gray-500 text-white rounded-[4px] p-0.5 flex items-center justify-center">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" clipRule="evenodd" />
                </svg>
              </span>
              HASIL DI TEMUKAN FRAKTUR TERDETEKSI !!
            </h2>
            
            <p className="text-gray-700 font-serif text-sm md:text-base leading-relaxed pl-1">
              AI mendeteksi kemungkinan adanya keretakan tulang pada area yang dianalisis
            </p>
          </div>

          {/* Box Tingkat Analisis (Biru) */}
          <div className="bg-[#9bf6ff] rounded-xl shadow-md p-5 border border-blue-200 mt-2">
            <div className="flex justify-between items-center mb-2">
              <span className="font-serif text-sm font-bold text-black">
                Tingkat Hasil Analisis
              </span>
              <span className="font-serif text-sm font-bold text-black">%</span>
            </div>
            {/* Progress Bar Abu-abu */}
            <div className="w-full h-3 bg-[#d1d5db] rounded-full overflow-hidden">
               {/* Isi bar (kosong/abu-abu sesuai gambar, atau bisa diisi jika ada datanya) */}
               <div className="h-full bg-[#d1d5db] w-full"></div> 
            </div>
          </div>

          {/* Box Detail Analisis (Abu-abu) */}
          <div className="bg-[#e5e7eb] rounded-xl shadow-sm p-5 border border-gray-300">
            <h3 className="font-serif font-bold text-black mb-3 text-lg">
              Detail Analisis:
            </h3>
            <div className="space-y-2 text-sm font-serif text-gray-800 pl-1">
              <div className="flex">
                <span className="w-40 font-semibold">Model:</span>
                <span>-</span>
              </div>
              <div className="flex">
                <span className="w-40 font-semibold">Waktu:</span>
                <span>-</span>
              </div>
              <div className="flex">
                <span className="w-40 font-semibold">Wilayah yang Dianalisis:</span>
                <span>-</span>
              </div>
              <div className="flex">
                <span className="w-40 font-semibold">Fraktur:</span>
                <span>-</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* FOOTER: GARIS & TOMBOL DOWNLOAD */}
      <div className="w-full max-w-6xl mt-auto">
        {/* Garis Pemisah */}
        <hr className="border-t-2 border-gray-300 mb-8 w-full" />
        
        {/* Tombol Download */}
        <button onClick={()=>navigate('/')} className="w-full bg-[#e2e8f0] hover:bg-[#cbd5e1] text-black font-serif font-bold py-3 rounded-lg shadow-sm transition-colors text-lg tracking-wide border border-gray-300">
          Download Gambar
        </button>
      </div>

    </div>
  );
};

export default AnalysisResultPage;