import React from 'react'

const WorkSteps = () => {
    const steps = [
    {
      id: 1,
      title: "Upload Gambar",
      desc: "Unggah gambar X-ray yang ingin dianalisis. Sistem kami mendukung format JPG dan PNG.",
      icon: (
        // Icon Upload Gambar
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-16 h-16 text-[#1e3a8a]">
           <path d="M11.47 1.72a.75.75 0 011.06 0l3 3a.75.75 0 01-1.06 1.06l-1.72-1.72V7.5h-1.5V4.06L9.53 5.78a.75.75 0 01-1.06-1.06l3-3zM11.25 7.5V15a.75.75 0 001.5 0V7.5h3.75a3 3 0 013 3v9a3 3 0 01-3 3h-9a3 3 0 01-3-3v-9a3 3 0 013-3h3.75z" />
           <path d="M6 13.5l4-4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
           <path d="M4 19h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 2,
      title: "AI Processing",
      desc: "Model kecerdasan buatan kami menganalisis gambar dengan algoritma deep learning terkini.",
      icon: (
        // Icon Otak/Brain
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-16 h-16 text-[#2563eb]">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
          <circle cx="12" cy="12" r="3" className="stroke-orange-400" strokeWidth="2" /> {/* Representasi kaca pembesar */}
        </svg>
      )
    },
    {
      id: 3,
      title: "Hasil",
      desc: "Terima hasil analisis lengkap dengan visual marking dan tingkat kepercayaan diagnosis.",
      icon: (
        // Icon Checkbox
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-16 h-16 text-[#3b82f6]">
          <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
        </svg>
      )
    }
  ];
  return (
   <section className="w-full bg-[#eef8ff] py-16 px-6 md:px-16">
      
      {/* HEADER SECTION */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-black mb-4">
          Cara Kerja
        </h2>
        <p className="text-lg md:text-xl font-serif text-black max-w-3xl mx-auto">
          Proses sederhana dalam 3 langkah untuk mendapatkan analisis AI yang akurat
        </p>
      </div>

      {/* CARDS CONTAINER */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        
        {steps.map((step) => (
          // CARD ITEM
          <div 
            key={step.id} 
            className="bg-[#b8f2f6] border border-gray-400 rounded-md p-6 flex flex-col items-center text-center shadow-sm relative h-full"
          >
            
            {/* Header Kartu: Angka & Judul */}
            <div className="w-full flex items-center justify-start gap-4 mb-8">
              {/* Kotak Angka dengan efek Shadow 3D */}
              <div className="w-10 h-10 bg-[#e0fbfc] border border-gray-500 rounded-sm flex items-center justify-center shadow-[3px_3px_0px_rgba(0,0,0,0.15)]">
                <span className="text-xl font-bold font-serif text-black">
                  {step.id}
                </span>
              </div>
              
              {/* Judul Langkah */}
              <h3 className="text-lg font-bold font-serif text-black">
                {step.title}
              </h3>
            </div>

            {/* Icon */}
            <div className="mb-6">
              {step.icon}
            </div>

            {/* Deskripsi */}
            <p className="text-sm font-serif font-semibold text-black leading-relaxed px-2">
              {step.desc}
            </p>

          </div>
        ))}

      </div>

    </section>
  )
}

export default WorkSteps
