import React from 'react'
import { FaPlay, FaPause, FaMusic } from 'react-icons/fa'

export default function MusicPlayer(){
  const audioRef = React.useRef(null)
  const [playing, setPlaying] = React.useState(false)

  function toggle(){
    if(!audioRef.current) return
    if(playing){ audioRef.current.pause(); setPlaying(false) }
    else { audioRef.current.play().catch(()=>{}); setPlaying(true) }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio ref={audioRef} loop src="/assets/temple_bells.mp3" />
      <button onClick={toggle} className="flex items-center gap-2 bg-white/90 px-4 py-2 rounded-full shadow-md border border-amber-100">
        <FaMusic className="text-amber-600" />
        <span className="text-sm">{playing ? 'Pause Music' : 'Play Music'}</span>
        {playing ? <FaPause className="ml-2 text-gray-700" /> : <FaPlay className="ml-2 text-gray-700" />}
      </button>
    </div>
  )
}
