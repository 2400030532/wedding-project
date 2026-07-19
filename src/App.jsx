import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Loader from './components/Loader/Loader'
import MusicPlayer from './components/MusicPlayer/MusicPlayer'

export default function App() {
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="min-h-screen bg-ivory">
      {loading ? <Loader /> : (
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      )}
      <MusicPlayer />
    </div>
  )
}
