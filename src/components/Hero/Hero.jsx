import React from 'react'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="relative pt-28 pb-20">
      <div className="absolute inset-0 bg-[url('/assets/palace.svg')] bg-cover bg-center opacity-70 filter blur-sm scale-105"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ivory/85"></div>
      <img src="/assets/mandala.svg" className="mandala-decor" alt="mandala" />
      <div className="relative max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8">
        {/* floating petals */}
        <div aria-hidden className="pointer-events-none">
          <div className="petal" style={{left: '10%', bottom: '10%', animationDuration: '10s'}}></div>
          <div className="petal" style={{left: '30%', bottom: '5%', animationDuration: '12s', width:'22px', height:'22px'}}></div>
          <div className="petal" style={{left: '70%', bottom: '15%', animationDuration: '9s', width:'34px', height:'34px'}}></div>
        </div>
        <motion.div initial={{ x: -60, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.9 }} className="flex-1">
          <h1 className="text-4xl md:text-6xl font-serif golden-text leading-tight">Together with their families</h1>
          <p className="mt-4 text-lg md:text-xl text-gray-700">Anandini ❤️ Raghav</p>
          <div className="mt-6 flex items-center gap-4">
            <div className="bg-amber-100/70 rounded-xl p-4 shadow-inner">
              <div className="text-sm text-gray-600">Wedding Date</div>
              <div className="font-serif text-xl">12 February 2027</div>
            </div>
            <div className="bg-white/60 rounded-xl p-4">
              <div className="text-sm text-gray-600">Venue</div>
              <div className="font-serif text-xl">Sri Venkateswara Temple, Tirupati</div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ delay:0.2 }} className="w-72 md:w-96">
          <div className="rounded-2xl border border-amber-200 shadow-2xl overflow-hidden bg-gradient-to-br from-white/90 to-ivory/80 p-4 golden-border">
            <div className="w-full h-72 bg-gradient-to-b from-amber-50 to-ivory rounded-lg flex items-center justify-center">
              <img src="/assets/bride_groom.svg" alt="bride-groom" className="w-64 h-64 object-contain rounded-full border-2 border-amber-200" />
            </div>
            <div className="mt-3 text-center">
              <div className="font-serif text-2xl golden-text">Pravallika & Sai Sandeep</div>
              <div className="text-sm text-gray-600">15 August 2026 • Sri Venkateswara Temple</div>
            </div>
          </div>
        </motion.div>
        
        <div className="absolute left-1/2 transform -translate-x-1/2 mt-8 -bottom-10 bg-white/70 px-6 py-3 rounded-full shadow-lg border border-amber-100">
          <div className="text-center">
            <div className="text-xs text-gray-600">Ceremony begins in</div>
            <div className="font-serif text-xl golden-text">00d 12h 34m 22s</div>
          </div>
        </div>
      </div>
    </section>
  )
}
