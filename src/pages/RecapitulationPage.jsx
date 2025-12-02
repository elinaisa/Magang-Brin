import React from 'react';
import { useNavigate } from 'react-router-dom';

const RecapitulationPage = () => {
  const navigate = useNavigate();

  // Data dummy sesuai gambar (bisa diganti dengan props dinamis nanti)
  const data = {
    nama: "Budi",
    model: "Retak pada bagian Tangan",
    waktu: "60 s",
    bagian: "Tangan mengalami keretakan tulang akibat kecelakaan motor",
    fraktur: "Tulang Besar"
  };

  return (
    <div className="min-h-screen w-full bg-[#eef8ff] flex flex-col items-center py-10 px-6 relative">
      
      {/* 1. TOMBOL KEMBALI */}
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

      {/* CONTAINER UTAMA (Tengah) */}
      <div className="flex flex-col md:flex-row items-start justify-center gap-8 w-full max-w-5xl mt-12 mb-auto">
        
        {/* === KOLOM KIRI: GAMBAR === */}
        <div className="w-full md:w-5/12 flex justify-center">
          <div className="w-72 h-72 md:w-80 md:h-80 bg-[#e6e4d5] rounded-xl shadow-sm flex items-center justify-center overflow-hidden p-6 relative">
            {/* Dekorasi Sudut (Brackets) */}
            <div className="absolute top-6 left-6 w-8 h-8 border-t-4 border-l-4 border-gray-800 rounded-tl-md"></div>
            <div className="absolute top-6 right-6 w-8 h-8 border-t-4 border-r-4 border-gray-800 rounded-tr-md"></div>
            <div className="absolute bottom-16 left-6 w-8 h-8 border-b-4 border-l-4 border-gray-800 rounded-bl-md"></div>
            <div className="absolute bottom-16 right-6 w-8 h-8 border-b-4 border-r-4 border-gray-800 rounded-br-md"></div>

            {/* Gambar Utama (Tulang) */}
            <img 
              src="FotoAnalysis.jpg" 
              alt="Scan Result" 
              className="w-2/3 h-2/3 object-contain opacity-80 mix-blend-multiply mb-8" 
            />
            
            {/* Teks FOTO */}
            <div className="absolute bottom-6 flex flex-col items-center">
                <div className="flex gap-1 mt-1">
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
                </div>
            </div>
          </div>
        </div>

        {/* === KOLOM KANAN: REKAPITULASI === */}
        <div className="w-full md:w-7/12">
          {/* Box Abu-abu */}
          <div className="bg-[#e2e8f0] rounded-xl p-6 md:p-8 shadow-sm text-gray-900">
            <h2 className="font-serif font-bold text-xl mb-4 text-black">
              Rekapitulasi:
            </h2>
            
            <div className="space-y-3 font-serif text-sm md:text-base">
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <span className="font-semibold min-w-[100px]">Nama:</span>
                <span>{data.nama}</span>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <span className="font-semibold min-w-[100px]">Model:</span>
                <span>{data.model}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:gap-2">
                <span className="font-semibold min-w-[100px]">Waktu:</span>
                <span>{data.waktu}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:gap-2">
                <span className="font-semibold min-w-[100px]">Bagian yang Dianalisis:</span>
                <span className="leading-snug">{data.bagian}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:gap-2">
                <span className="font-semibold min-w-[100px]">Fraktur:</span>
                <span>{data.fraktur}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* FOOTER: GARIS & TOMBOL SELESAI */}
      <div className="w-full max-w-5xl mt-10">
        {/* Garis Horizontal Tipis */}
        <div className="border-t border-gray-400 mb-6 w-full"></div>
        
        {/* Tombol Selesai */}
        <button 
          onClick={() => navigate('/')} // Kembali ke Home
          className="w-full bg-[#e2e8f0] hover:bg-[#cbd5e1] text-black font-serif font-bold py-4 rounded-xl shadow-sm transition-colors tracking-widest uppercase text-sm md:text-base"
        >
          SELESAI
        </button>
      </div>

    </div>
  );
};

export default RecapitulationPage;