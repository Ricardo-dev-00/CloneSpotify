import { createContext, useState, useRef, useEffect } from 'react'

export const PlayerContext = createContext()

export const PlayerProvider = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.5)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [playlist, setPlaylist] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)

  const audioRef = useRef(new Audio())

  // Atualiza o audio quando a música muda
  useEffect(() => {
    if (currentTrack) {
      audioRef.current.src = currentTrack.preview
      audioRef.current.volume = volume

      if (isPlaying) {
        audioRef.current.play().catch((error) => {
          console.error('Erro ao reproduzir:', error)
          setIsPlaying(false)
        })
      }
    }
  }, [currentTrack])

  // Controla play/pause
  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch((error) => {
        console.error('Erro ao reproduzir:', error)
        setIsPlaying(false)
      })
    } else {
      audioRef.current.pause()
    }
  }, [isPlaying])

  // Atualiza volume
  useEffect(() => {
    audioRef.current.volume = volume
  }, [volume])

  // Event listeners do audio
  useEffect(() => {
    const audio = audioRef.current

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnded = () => {
      setIsPlaying(false)
      playNext()
    }

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [playlist, currentIndex])

  const playTrack = (track, newPlaylist = null, index = 0) => {
    setCurrentTrack(track)
    setIsPlaying(true)

    if (newPlaylist) {
      setPlaylist(newPlaylist)
      setCurrentIndex(index)
    }
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const playNext = () => {
    if (playlist.length > 0 && currentIndex < playlist.length - 1) {
      const nextIndex = currentIndex + 1
      setCurrentIndex(nextIndex)
      setCurrentTrack(playlist[nextIndex])
      setIsPlaying(true)
    }
  }

  const playPrevious = () => {
    if (playlist.length > 0 && currentIndex > 0) {
      const prevIndex = currentIndex - 1
      setCurrentIndex(prevIndex)
      setCurrentTrack(playlist[prevIndex])
      setIsPlaying(true)
    }
  }

  const seekTo = (time) => {
    audioRef.current.currentTime = time
    setCurrentTime(time)
  }

  const changeVolume = (newVolume) => {
    setVolume(newVolume)
  }

  const value = {
    currentTrack,
    isPlaying,
    volume,
    currentTime,
    duration,
    playlist,
    currentIndex,
    playTrack,
    togglePlay,
    playNext,
    playPrevious,
    seekTo,
    changeVolume,
  }

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}
