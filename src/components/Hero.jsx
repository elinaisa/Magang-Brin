import React from 'react'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate=useNavigate()
  return (
    <section className="w-full bg-[#eef8ff] py-12 md:py-20 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between">
      
      {/* BAGIAN KIRI: Teks & Tombol */}
      <div className="w-full md:w-1/2 flex flex-col gap-6 mb-10 md:mb-0">
        
        {/* Judul Kecil/Heading */}
        <h2 className="text-lg md:text-xl text-gray-800 font-medium tracking-wide">
          Deteksi Keretakan Tulang
        </h2>

        {/* Paragraf Deskripsi */}
        <p className="text-gray-700 leading-relaxed text-base md:text-lg max-w-lg">
          Platform analisis X-ray berbasis kecerdasan buatan yang membantu tenaga medis melakukan screening cepat dan akurat untuk deteksi patah tulang.
        </p>

        {/* Tombol Action */}
        <div>
          <button onClick={()=>navigate('/Demo')} className="bg-[#30aab4] hover:bg-[#268c94] text-white font-serif font-bold py-2 px-6 rounded-[5px] shadow-sm transition-colors text-lg tracking-wide">
            Mulai Analisis
          </button>
        </div>
      </div>

      {/* BAGIAN KANAN: Ilustrasi Dokter */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-end relative">
        {/* CATATAN: 
            Ganti 'src' di bawah ini dengan path gambar dokter Anda yang sebenarnya.
            Jika belum ada, saya gunakan placeholder sementara.
        */}
        <div className="relative w-full max-w-md">
           {/* Placeholder untuk gambar dokter */}
           <img 
            src="FotoDokter.jpg" 
            alt="Ilustrasi Dokter" 
            className="w-full h-auto object-contain mix-blend-multiply"
            // mix-blend-multiply berguna jika gambar Anda punya background putih 
            // tapi ingin menyatu dengan background biru section.
           />
           
           {/* (Opsional) Jika Anda ingin membuat kotak biru/icon plus secara manual dengan CSS:
               Anda bisa menambahkan elemen div absolute di sini jika gambar dokternya terpisah dari background X-ray.
           */}
        </div>
      </div>

    </section>
  )
}

export default Hero
