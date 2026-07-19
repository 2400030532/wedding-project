import React from 'react'
import { motion } from 'framer-motion'

export default function Invitation(){
  const [opened, setOpened] = React.useState(false)

  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col items-center">
          <h2 className="text-2xl font-serif golden-text">Open Invitation</h2>
          <p className="text-gray-600 mt-2">Unfurl the royal scroll to witness our sacred vows</p>

          <div className="mt-8">
            <motion.div
              onClick={() => setOpened(o => !o)}
              animate={{ rotateX: opened ? -10 : 0 }}
              transition={{ duration: 0.9 }}
              className="w-96 h-56 bg-gradient-to-b from-amber-100 to-amber-300 rounded-3xl shadow-2xl flex items-center justify-center cursor-pointer golden-border"
            >
              <div className="text-center p-4">
                <div className="font-serif text-lg">|| श्री गणेशाय नमः ||</div>
                <div className="mt-2 text-sm text-gray-700">Tap to Open the Royal Scroll</div>
              </div>
            </motion.div>
          </div>

          {opened && (
            <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="mt-6 p-8 bg-gradient-to-br from-white/90 to-ivory rounded-2xl shadow-lg golden-border">
              <p className="font-serif text-2xl golden-text">Pravallika & Sai Sandeep</p>
              <p className="text-gray-700 mt-4">With the blessings of our families, we invite you to join us for the sacred Saptapadi ceremony on 15th August 2026 at Sri Venkateswara Temple.</p>
              <div className="mt-4 text-sm text-gray-600">Venue: Chenna's Convention Hall, Peddipalem, Visakhapatnam</div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
