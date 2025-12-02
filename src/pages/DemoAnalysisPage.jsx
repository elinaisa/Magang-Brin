import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

const DemoAnalysisPage = () => {
  const navigate=useNavigate()
    const [isDragging, setIsDragging] = useState(false);

  // Fungsi untuk menangani event drag & drop visual
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    // Di sini logika untuk memproses file yang di-drop
    console.log(e.dataTransfer.files);
  };
  return (
   <div className="min-h-screen w-full bg-[#eef8ff] flex flex-col items-center pt-20 relative px-4">
      
      {/* 1. TOMBOL KEMBALI (Back Button) */}
      <div className="absolute top-6 left-6 md:top-8 md:left-8">
        <button
          onClick={() => window.history.back()} 
          className="text-black hover:scale-110 transition-transform focus:outline-none"
        >
          {/* Ikon Panah Melengkung (Outline tebal hitam) */}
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

      {/* 2. JUDUL HALAMAN */}
      {/* Menggunakan text-shadow kustom via drop-shadow untuk efek timbul */}
      <h1 className="text-4xl md:text-6xl font-serif font-bold text-[#4fbbe3] mb-16 drop-shadow-[2px_2px_1px_rgba(0,0,0,0.1)] tracking-wide">
        Demo Analisis
      </h1>

      {/* 3. KARTU UPLOAD (Area Drag & Drop) */}
      <div 
        className={`
          w-full max-w-4xl bg-white rounded-xl shadow-[0_4px_15px_rgba(0,0,0,0.05)] 
          border-2 transition-all duration-300 ease-in-out cursor-pointer group
          flex flex-col items-center justify-center py-20 px-6
          ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-white hover:border-blue-200'}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('fileInput').click()} // Klik div memicu input file
      >
        
        {/* Input File Tersembunyi */}
        <input 
          type="file" 
          id="fileInput" 
          className="hidden" 
          accept=".jpg, .jpeg, .png" 
        />

        {/* Ikon Awan (Cloud Upload) */}
        <div onClick={() =>navigate('/Analysis')} className="w-20 h-20 rounded-full border border-blue-300 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 bg-white">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth={1.5} 
            stroke="currentColor" 
            className="w-10 h-10 text-blue-500"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
          </svg>
        </div>

        {/* Teks Instruksi */}
        <h2 className="text-xl md:text-2xl font-serif font-bold text-black text-center mb-3">
          Klik atau drag dan drop gambar X-ray
        </h2>

        {/* Subteks Format */}
        <p className="text-sm md:text-base font-serif font-bold text-gray-800 text-center tracking-wide">
          Format: JPG, PNG (Max 10MB)
        </p>

      </div>

    </div>
  )
}

export default DemoAnalysisPage
