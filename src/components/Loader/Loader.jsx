import React from 'react'
import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-b from-ivory to-ivory z-50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9 }}
        className="p-8 bg-white/80 backdrop-blur rounded-3xl shadow-2xl border border-amber-200"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 flex items-center justify-center text-4xl font-serif text-amber-800">ॐ</div>
          <div className="text-center">
            <h2 className="text-2xl font-serif golden-text">श्री गणेशाय नमः</h2>
            <p className="text-sm text-gray-600">Inviting blessings for the beginning</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
