import { usePlayer } from '../../hooks/usePlayer'

const MusicCard = ({ track, playlist, index }) => {
  const { playTrack, currentTrack, isPlaying } = usePlayer()

  const isCurrentTrack = currentTrack?.id === track.id
  const isCurrentlyPlaying = isCurrentTrack && isPlaying

  const handleClick = () => {
    playTrack(track, playlist, index)
  }

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div
      onClick={handleClick}
      className="bg-spotify-gray p-3 md:p-4 rounded-lg hover:bg-spotify-gray-hover transition-all cursor-pointer group relative"
    >
      <div className="relative mb-3 md:mb-4">
        <img
          src={track.album?.cover_medium || track.artist?.picture_medium}
          alt={track.title}
          className="w-full aspect-square object-cover rounded-md shadow-lg"
        />

        {/* Play button overlay */}
        <div
          className={`absolute bottom-2 right-2 bg-spotify-green rounded-full p-2 md:p-3 shadow-lg transition-all ${
            isCurrentlyPlaying
              ? 'opacity-100'
              : 'opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0'
          }`}
        >
          {isCurrentlyPlaying ? (
            <svg
              className="w-4 h-4 md:w-6 md:h-6 text-black"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg
              className="w-4 h-4 md:w-6 md:h-6 text-black"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </div>

        {/* Now playing indicator */}
        {isCurrentlyPlaying && (
          <div className="absolute top-2 right-2 bg-spotify-green px-1.5 md:px-2 py-0.5 md:py-1 rounded text-xs font-bold text-black">
            Tocando
          </div>
        )}
      </div>

      <div className="space-y-0.5 md:space-y-1">
        <h3
          className={`text-sm md:text-base font-semibold truncate ${isCurrentTrack ? 'text-spotify-green' : 'text-spotify-white'}`}
        >
          {track.title}
        </h3>
        <p className="text-xs md:text-sm text-spotify-text-gray truncate">{track.artist?.name}</p>
        {track.duration && (
          <p className="text-xs text-spotify-text-gray hidden md:block">
            {formatDuration(track.duration)}
          </p>
        )}
      </div>
    </div>
  )
}

export default MusicCard
