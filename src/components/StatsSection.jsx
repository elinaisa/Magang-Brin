import React from 'react'
import { useNavigate } from 'react-router-dom'

const StatsSection = () => {
  const navigate=useNavigate()
  return (
    <section className="w-full bg-[#eef8ff] py-8 px-4 md:px-16 flex flex-col gap-8">
      
      {/* BAGIAN 1: STATISTIK */}
      <div className="max-w-4xl mx-auto w-full grid grid-cols-3 gap-4 text-center">
        {/* Item 1 */}
        <div className="flex flex-col items-center">
          <span className="text-2xl md:text-3xl font-bold font-serif text-gray-900 mb-2">
            90%
          </span>
          <span className="text-sm md:text-base font-bold text-gray-900">
            Akurasi AI
          </span>
        </div>

        {/* Item 2 */}
        <div className="flex flex-col items-center">
          <span className="text-2xl md:text-3xl font-bold font-serif text-gray-900 mb-2">
            &lt;60s
          </span>
          <span className="text-sm md:text-base font-bold text-gray-900">
            Analisi Waktu
          </span>
        </div>

        {/* Item 3 */}
        <div className="flex flex-col items-center">
          <span className="text-2xl md:text-3xl font-bold font-serif text-gray-900 mb-2">
            24/7
          </span>
          <span className="text-sm md:text-base font-bold text-gray-900">
            Jam Ketersediaan
          </span>
        </div>
      </div>

      {/* BAGIAN 2: GAMBAR VISUALISASI DENGAN OVERLAY */}
      <div className="relative w-full max-w-5xl mx-auto rounded-lg overflow-hidden shadow-lg group">
        
        {/* Gambar Utama (Placeholder Anatomi/Xray) */}
        {/* Catatan: Ganti src dengan gambar anatomi asli Anda */}
        <img onClick={()=>navigate('/Result')}
          src="https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=2535&auto=format&fit=crop" 
          alt="Visualisasi Anatomi Tulang" 
          className="w-full h-[400px] md:h-[500px] object-cover object-center"
        />

        {/* Overlay Card (Glassmorphism Effect) */}
        <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 bg-gray-900/60 backdrop-blur-md rounded-lg p-5 text-white flex justify-between items-center border border-white/10">
          
          {/* Teks Status Kiri */}
          <div>
            <p className="text-xs md:text-sm text-gray-300 font-medium mb-1">
              Status Analisis
            </p>
            <h3 className="text-lg md:text-2xl font-bold font-serif tracking-wide uppercase">
              Analisis Deteksi Selesai
            </h3>
          </div>

          {/* Simbol Persen Kanan */}
          <div className="text-2xl md:text-4xl font-light opacity-80">
            %
          </div>
          
        </div>
      </div>

    </section>
  )
}

export default StatsSection
