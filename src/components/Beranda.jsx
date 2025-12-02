import React from 'react';
import { useNavigate } from 'react-router-dom';

const AnalysisResultPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#eef8ff] flex flex-col items-center py-10 px-6 relative">
      
      {/* 1. TOMBOL KEMBALI (Pojok Kiri Atas) */}
      <div className="absolute top-6 left-6 md:top-8 md:left-8 z-10">
        <button 
          onClick={() => navigate(-1)} 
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

      {/* CONTAINER UTAMA */}
      <div className="flex flex-col lg:flex-row items-start justify-center gap-12 w-full max-w-6xl mt-12 mb-12">
        
        {/* === KOLOM KIRI: GAMBAR === */}
        <div className="w-full lg:w-5/12 flex justify-center">
          <div className="w-72 h-72 md:w-96 md:h-96 bg-[#e6e4d5] rounded-xl shadow-md flex items-center justify-center relative overflow-hidden p-8">
            
            {/* Dekorasi Sudut (Siku-siku Hitam) */}
            <div className="absolute top-6 left-6 w-8 h-8 border-t-4 border-l-4 border-gray-800 rounded-tl-md"></div>
            <div className="absolute top-6 right-6 w-8 h-8 border-t-4 border-r-4 border-gray-800 rounded-tr-md"></div>
            <div className="absolute bottom-12 left-6 w-8 h-8 border-b-4 border-l-4 border-gray-800 rounded-bl-md"></div>
            <div className="absolute bottom-12 right-6 w-8 h-8 border-b-4 border-r-4 border-gray-800 rounded-br-md"></div>

            {/* Gambar Tulang / Placeholder FOTO */}
            <div className="flex flex-col items-center justify-center opacity-80 mix-blend-multiply pb-6">
                {/* Lingkaran dengan Icon Tulang */}
                <div className="border-4 border-gray-800 rounded-full p-4 mb-2">
                     <img 
                        src="https://cdn-icons-png.flaticon.com/512/2964/2964514.png" 
                        alt="Hasil Scan" 
                        className="w-32 h-32 md:w-40 md:h-40 object-contain" 
                    />
                </div>
                
                {/* Teks FOTO */}
                <span className="text-4xl font-bold text-gray-800 tracking-[0.2em] mt-2 font-sans">
                  •FOTO•
                </span>
                 {/* Titik-titik di bawah text */}
                 <div className="flex gap-1.5 mt-2">
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
                 </div>
            </div>
          </div>
        </div>

        {/* === KOLOM KANAN: HASIL & DETAIL === */}
        <div className="w-full lg:w-7/12 flex flex-col gap-8">
          
          {/* Header Status (Warna Hijau Neon) */}
          <div className="text-center lg:text-left space-y-4">
            <h2 className="text-xl md:text-2xl font-bold font-serif text-[#00ff00] flex items-center justify-center lg:justify-start gap-3 drop-shadow-sm tracking-wide">
              {/* Checkbox Icon Kecil */}
              <div className="w-5 h-5 bg-gray-600 rounded-[3px] flex items-center justify-center shadow-sm">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white">
                  <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" clipRule="evenodd" />
                </svg>
              </div>
              HASIL DI TEMUKAN FRAKTUR TERDETEKSI !!
            </h2>
            
            <p className="text-gray-800 font-serif text-sm md:text-base leading-relaxed pl-1">
              AI mendeteksi kemungkinan adanya keretakan tulang pada area yang dianalisis
            </p>
          </div>

          {/* Kartu Biru: Tingkat Hasil Analisis */}
          <div className="bg-[#9bf6ff] rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6 border border-blue-200">
            <div className="flex justify-between items-center mb-3">
              <span className="font-serif text-sm font-bold text-black">
                Tingkat Hasil Analisis
              </span>
              <span className="font-serif text-sm font-bold text-black">%</span>
            </div>
            {/* Progress Bar Container */}
            <div className="w-full h-4 bg-[#d1d5db] rounded-full overflow-hidden shadow-inner">
               {/* Bar isinya kosong/abu-abu sesuai gambar */}
               <div className="h-full w-0 bg-gray-400"></div> 
            </div>
          </div>

          {/* Kartu Abu-abu: Detail Analisis */}
          <div className="bg-[#e5e7eb] rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6 border border-gray-300">
            <h3 className="font-serif font-bold text-black mb-4 text-lg">
              Detail Analisis:
            </h3>
            <div className="space-y-3 text-sm font-serif text-gray-800 pl-1">
              <div className="grid grid-cols-12 gap-2">
                <span className="col-span-4 font-semibold">Model:</span>
                <span className="col-span-8 border-b border-gray-300 pb-1"></span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <span className="col-span-4 font-semibold">Waktu:</span>
                <span className="col-span-8 border-b border-gray-300 pb-1"></span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <span className="col-span-4 font-semibold">Wilayah yang Dianalisis:</span>
                <span className="col-span-8 border-b border-gray-300 pb-1"></span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <span className="col-span-4 font-semibold">Fraktur:</span>
                <span className="col-span-8 border-b border-gray-300 pb-1"></span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* FOOTER: GARIS & TOMBOL DOWNLOAD */}
      <div className="w-full max-w-6xl mt-auto">
        {/* Garis Pemisah */}
        <div className="w-full border-t border-gray-400 mb-8"></div>
        
        {/* Tombol Download Gambar */}
        <button className="w-full bg-[#e2e8f0] hover:bg-[#cbd5e1] text-black font-serif font-bold py-4 rounded-lg shadow-sm transition-colors text-lg tracking-wide">
          Download Gambar
        </button>
      </div>

    </div>
  );
};

export default AnalysisResultPage;