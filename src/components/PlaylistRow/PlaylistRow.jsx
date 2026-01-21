import { usePlayer } from '../../hooks/usePlayer'

const PlaylistRow = ({ track, playlist, index }) => {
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
      className="grid grid-cols-[auto,1fr,auto] gap-4 items-center p-3 rounded-md hover:bg-spotify-gray-hover transition-colors cursor-pointer group"
    >
      {/* Album cover e play button */}
      <div className="relative w-12 h-12">
        <img
          src={track.album?.cover_small || track.artist?.picture_small}
          alt={track.title}
          className="w-full h-full object-cover rounded"
        />
        <div
          className={`absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center rounded transition-opacity ${
            isCurrentlyPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
        >
          {isCurrentlyPlaying ? (
            <svg className="w-4 h-4 text-spotify-green" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </div>
      </div>

      {/* Track info */}
      <div className="min-w-0">
        <p
          className={`font-medium truncate ${isCurrentTrack ? 'text-spotify-green' : 'text-spotify-white'}`}
        >
          {track.title}
        </p>
        <p className="text-sm text-spotify-text-gray truncate">{track.artist?.name}</p>
      </div>

      {/* Duration */}
      <div className="text-sm text-spotify-text-gray">{formatDuration(track.duration)}</div>
    </div>
  )
}

export default PlaylistRow
