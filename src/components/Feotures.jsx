import React from 'react'

const Feotures = () => {
    const features = [
    {
      id: 1,
      title: "Upload Mudah",
      desc: "Unggah gambar X-ray dalam format JPG atau PNG dengan mudah dan cepat.",
      icon: (
        // Icon Cloud Upload
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-14 h-14 text-blue-500">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
        </svg>
      )
    },
    {
      id: 2,
      title: "AI Analysis",
      desc: "Teknologi deep learning terdepan menganalisis gambar untuk mendeteksi keretakan tulang.",
      icon: (
        // Icon Brain + Magnifier
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-14 h-14 text-blue-600">
           <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
           <circle cx="10" cy="14" r="4" className="stroke-orange-500" strokeWidth="2" fill="none"/>
           <path d="M13 17l2 2" className="stroke-orange-500" strokeWidth="2"/>
        </svg>
      )
    },
    {
      id: 3,
      title: "Hasil Cepat",
      desc: "Dapatkan hasil analisis lengkap dalam waktu yang cepat",
      icon: (
        // Icon Lightning
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-14 h-14 text-black">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      )
    },
    {
      id: 4,
      title: "Riwayat",
      desc: "Semua hasil analisis tersimpan dan dapat diakses kembali kapan saja.",
      icon: (
        // Icon History / Clock
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-14 h-14 text-black">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      id: 5,
      title: "Keamanan Data",
      desc: "Data medis dienkripsi untuk keamanan maksimal.",
      icon: (
        // Icon Shield + Lock
        <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-14 h-14 text-blue-400">
                <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.352-.172-2.67-.485-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08zm3.094 8.016a3 3 0 10-5.22 0 3.001 3.001 0 002.61 2.94V14.25a.75.75 0 001.5 0v-1.123a3.001 3.001 0 001.11-2.94z" clipRule="evenodd" />
            </svg>
             {/* Ikon Gembok Putih Kecil di tengah */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mt-1">
                 <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clipRule="evenodd" />
            </svg>
        </div>
      )
    },
  ];
  return (
    <section className="w-full bg-[#eef8ff] py-16 px-6 md:px-12">
      
      {/* HEADER */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-black mb-6">
          Fitur Keunggulan
        </h2>
        <p className="text-lg md:text-xl font-bold font-serif text-black max-w-4xl mx-auto leading-relaxed">
          Platform dengan teknologi AI terkini untuk membantu diagnosis medis yang lebih cepat dan akurat
        </p>
      </div>

      {/* CARDS CONTAINER */}
      {/* Flex wrap + Justify Center akan otomatis membuat layout 3 di atas, 2 di bawah (centered) */}
      <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
        
        {features.map((feature) => (
          <div 
            key={feature.id}
            className="w-full md:w-[320px] h-[340px] bg-[#b8f2f6] border border-gray-400 rounded-lg p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Bagian Judul */}
            <h3 className="text-xl font-bold font-serif text-black mb-6">
              {feature.title}
            </h3>

            {/* Bagian Icon */}
            <div className="mb-6">
              {feature.icon}
            </div>

            {/* Bagian Deskripsi */}
            <p className="text-sm font-bold font-serif text-black leading-relaxed">
              {feature.desc}
            </p>
          </div>
        ))}

      </div>

    </section>
  )
}

export default Feotures
