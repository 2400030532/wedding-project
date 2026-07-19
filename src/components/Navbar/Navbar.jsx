import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <nav className="fixed w-full z-40 top-0 left-0 py-4 px-6 backdrop-blur bg-white/30 border-b border-white/10">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-300 to-amber-600 flex items-center justify-center font-serif text-lg">RJ</div>
          <div className="text-sm">
            <div className="font-serif text-amber-800">Royal</div>
            <div className="text-xs text-gray-600">Wedding Invitation</div>
          </div>
        </div>
        <div className="hidden md:flex gap-6 text-sm text-gray-700">
          <Link to="#">Home</Link>
          <Link to="#">Our Story</Link>
          <Link to="#">Events</Link>
          <Link to="#">Gallery</Link>
          <Link to="#">Venue</Link>
          <Link to="#">Family</Link>
          <Link to="#">Blessings</Link>
          <Link to="#">RSVP</Link>
        </div>
      </div>
    </nav>
  )
}
