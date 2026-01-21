import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { PlayerProvider } from './context/PlayerContext'
import Sidebar from './components/Sidebar/Sidebar'
import Player from './components/Player/Player'
import Home from './pages/Home/Home'
import Search from './pages/Search/Search'
import Library from './pages/Library/Library'

function App() {
  return (
    <PlayerProvider>
      <Router>
        <div className="flex h-screen bg-spotify-black">
          {/* Desktop Sidebar - hidden on mobile */}
          <div className="hidden md:block">
            <Sidebar />
          </div>

          {/* Main content with proper padding for mobile bottom nav and player */}
          <main className="flex-1 overflow-y-auto pb-32 md:pb-24">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/library" element={<Library />} />
            </Routes>
          </main>
        </div>

        {/* Player fixed at bottom */}
        <Player />

        {/* Mobile Bottom Navigation - hidden on desktop */}
        <div className="md:hidden">
          <Sidebar />
        </div>
      </Router>
    </PlayerProvider>
  )
}

export default App
