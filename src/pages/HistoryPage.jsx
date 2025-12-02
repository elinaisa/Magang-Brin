import React from 'react';
import { useNavigate } from 'react-router-dom';

const HistoryPage = () => {
  const navigate = useNavigate();

  // Data Mockup (sesuai teks di gambar)
  const historyData = [
    {
      id: 1,
      name: "Budi",
      age: "25 thn",
      date: "15/11/2025",
      gender: "Pria",
      desc: "Tangan mengalami keretakan tulang akibat kecelakaan motor"
    },
    {
      id: 2,
      name: "Karina",
      age: "19",
      date: "17/7/2024",
      gender: "Wanita",
      desc: "Kaki di dekat bagian tulang kering yang mengalami patah tulang akibat benturan keras dengan besi"
    },
    {
      id: 3,
      name: "Culling",
      age: "25",
      date: "21/10/2023",
      gender: "Pria",
      desc: "bagian diafragma yang mengalami patah bagian tulang rusuk yang menembus ke organ lain"
    }
  ];

  return (
    <div className="min-h-screen w-full bg-[#eef8ff] flex flex-col items-center py-10 px-4 md:px-8 relative">
      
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

      {/* CONTAINER LIST RIWAYAT */}
      <div className="w-full max-w-5xl mt-16 md:mt-12 mb-8 flex flex-col gap-6">
        
        {historyData.map((item) => (
          // KARTU ITEM
          <div 
            key={item.id} 
            className="bg-[#e2e8f0] rounded-xl p-4 md:p-6 shadow-sm flex flex-col md:flex-row gap-6 items-start"
          >
            {/* Bagian Kiri: Thumbnail Gambar */}
            <div className="flex-shrink-0 mx-auto md:mx-0">
              <div className="w-32 h-32 md:w-40 md:h-40 bg-[#e6e4d5] rounded-lg shadow-inner flex flex-col items-center justify-center relative overflow-hidden">
                {/* Dekorasi Siku (Brackets) Kecil */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-gray-600 rounded-tl-sm"></div>
                <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-gray-600 rounded-tr-sm"></div>
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-gray-600 rounded-bl-sm"></div>
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-gray-600 rounded-br-sm"></div>

                {/* Ikon Tulang */}
                <img 
                  src="FotoAnalysis.jpg" 
                  alt="Thumbnail" 
                  className="w-12 h-12 md:w-16 md:h-16 object-contain opacity-60 mix-blend-multiply mb-2" 
                />
    
              </div>
            </div>

            {/* Bagian Kanan: Detail Teks */}
            <div className="flex-grow font-serif text-black">
              <h3 className="font-bold text-xl md:text-2xl mb-3">
                Riwayat
              </h3>
              
              <div className="space-y-1.5 text-sm md:text-base">
                <div className="flex flex-col sm:flex-row sm:items-baseline">
                  <span className="font-bold w-24 flex-shrink-0">Nama:</span>
                  <span>{item.name}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline">
                  <span className="font-bold w-24 flex-shrink-0">Umur:</span>
                  <span>{item.age}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline">
                  <span className="font-bold w-24 flex-shrink-0">Tanggal:</span>
                  <span>{item.date}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline">
                  <span className="font-bold w-24 flex-shrink-0">Gender:</span>
                  <span>{item.gender}</span>
                </div>
                <div className="mt-2">
                  <span className="font-bold block mb-1">Bagian yang Dianalisis:</span>
                  <p className="leading-snug text-gray-800">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}

      </div>

      {/* FOOTER: GARIS & TOMBOL DOWNLOAD */}
      <div className="w-full max-w-5xl mt-auto">
        {/* Garis Horizontal */}
        <div className="border-t-2 border-gray-300 mb-6 w-full"></div>
        
        {/* Tombol Download Rekapitulasi */}
        <button className="w-full bg-[#e2e8f0] hover:bg-[#cbd5e1] text-black font-serif font-bold py-4 rounded-xl shadow-sm transition-colors tracking-wide text-base md:text-lg">
          Download Rekapitulasi
        </button>
      </div>

    </div>
  );
};

export default HistoryPage;