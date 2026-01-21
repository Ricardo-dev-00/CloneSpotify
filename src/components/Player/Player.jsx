import { usePlayer } from '../../hooks/usePlayer'
import { useEffect, useState } from 'react'

const Player = () => {
  const {
    currentTrack,
    isPlaying,
    volume,
    currentTime,
    duration,
    togglePlay,
    playNext,
    playPrevious,
    seekTo,
    changeVolume,
  } = usePlayer()

  const [showVolumeSlider, setShowVolumeSlider] = useState(false)

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleProgressChange = (e) => {
    const newTime = parseFloat(e.target.value)
    seekTo(newTime)
  }

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value)
    changeVolume(newVolume)
  }

  if (!currentTrack) {
    return null
  }

  return (
    <footer className="fixed bottom-16 md:bottom-0 left-0 right-0 bg-spotify-gray border-t border-spotify-border px-2 md:px-4 py-2 md:py-3 z-30">
      <div className="flex flex-col md:flex-row items-center md:justify-between gap-2 md:gap-4">
        {/* Track info */}
        <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0 w-full md:w-auto">
          <img
            src={currentTrack.album?.cover_small || currentTrack.artist?.picture_small}
            alt={currentTrack.title}
            className="w-12 h-12 md:w-14 md:h-14 rounded object-cover flex-shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs md:text-sm font-medium text-spotify-white truncate">
              {currentTrack.title}
            </p>
            <p className="text-xs text-spotify-text-gray truncate">{currentTrack.artist?.name}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex-1 max-w-2xl w-full">
          <div className="flex items-center justify-center gap-3 md:gap-4 mb-1 md:mb-2">
            <button
              onClick={playPrevious}
              className="text-spotify-text-gray hover:text-spotify-white transition-colors"
              aria-label="Música anterior"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 6h2v12H6V6zm3.5 6l8.5 6V6l-8.5 6z" />
              </svg>
            </button>

            <button
              onClick={togglePlay}
              className="bg-spotify-white hover:scale-105 text-black rounded-full p-2 md:p-2 transition-transform"
              aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
            >
              {isPlaying ? (
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            <button
              onClick={playNext}
              className="text-spotify-text-gray hover:text-spotify-white transition-colors"
              aria-label="Próxima música"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 18h2V6h-2v12zM6 18l8.5-6L6 6v12z" />
              </svg>
            </button>
          </div>

          {/* Progress bar */}
          <div className="flex items-center gap-1 md:gap-2">
            <span className="text-xs text-spotify-text-gray w-8 md:w-10 text-right">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleProgressChange}
              className="flex-1 h-1 bg-spotify-border rounded-lg appearance-none cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none
                [&::-webkit-slider-thumb]:w-3
                [&::-webkit-slider-thumb]:h-3
                [&::-webkit-slider-thumb]:rounded-full
                [&::-webkit-slider-thumb]:bg-spotify-white
                [&::-webkit-slider-thumb]:cursor-pointer
                hover:[&::-webkit-slider-thumb]:bg-spotify-green"
              style={{
                background: `linear-gradient(to right, #1ED760 0%, #1ED760 ${(currentTime / duration) * 100}%, #2A2A2A ${(currentTime / duration) * 100}%, #2A2A2A 100%)`,
              }}
            />
            <span className="text-xs text-spotify-text-gray w-8 md:w-10">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Volume control - hidden on mobile */}
        <div className="hidden md:flex items-center gap-2 flex-1 justify-end">
          <button
            onClick={() => setShowVolumeSlider(!showVolumeSlider)}
            className="text-spotify-text-gray hover:text-spotify-white transition-colors"
            aria-label="Volume"
          >
            {volume === 0 ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
              </svg>
            ) : volume < 0.5 ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 9v6h4l5 5V4l-5 5H7z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
              </svg>
            )}
          </button>

          {showVolumeSlider && (
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="w-24 h-1 bg-spotify-border rounded-lg appearance-none cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none
                [&::-webkit-slider-thumb]:w-3
                [&::-webkit-slider-thumb]:h-3
                [&::-webkit-slider-thumb]:rounded-full
                [&::-webkit-slider-thumb]:bg-spotify-white
                [&::-webkit-slider-thumb]:cursor-pointer
                hover:[&::-webkit-slider-thumb]:bg-spotify-green"
              style={{
                background: `linear-gradient(to right, #1ED760 0%, #1ED760 ${volume * 100}%, #2A2A2A ${volume * 100}%, #2A2A2A 100%)`,
              }}
            />
          )}
        </div>
      </div>
    </footer>
  )
}

export default Player
