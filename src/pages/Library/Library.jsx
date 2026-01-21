import { useState, useEffect } from 'react'
import Header from '../../components/Header/Header'
import PlaylistRow from '../../components/PlaylistRow/PlaylistRow'
import LoadingSkeleton from '../../components/LoadingSkeleton/LoadingSkeleton'
import api from '../../services/api'

const Library = () => {
  const [savedTracks, setSavedTracks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadLibrary()
  }, [])

  const loadLibrary = async () => {
    try {
      setLoading(true)
      setError(null)
      // Carrega algumas músicas populares como "biblioteca"
      const tracks = await api.getChart(50)
      setSavedTracks(tracks)
    } catch (err) {
      setError('Erro ao carregar biblioteca. Tente novamente.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <Header title="Sua Biblioteca" subtitle="Suas músicas favoritas em um só lugar" />

      <div className="px-4 md:px-8 pb-8">
        {error && (
          <div className="bg-red-500 bg-opacity-10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
            <button onClick={loadLibrary} className="ml-4 underline hover:no-underline">
              Tentar novamente
            </button>
          </div>
        )}

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl md:text-2xl font-bold text-spotify-white">Músicas Curtidas</h2>
            <p className="text-sm md:text-base text-spotify-text-gray">
              {savedTracks.length} músicas
            </p>
          </div>

          <div className="space-y-1">
            {loading
              ? Array.from({ length: 10 }).map((_, index) => (
                  <LoadingSkeleton key={index} type="row" />
                ))
              : savedTracks.map((track, index) => (
                  <PlaylistRow key={track.id} track={track} playlist={savedTracks} index={index} />
                ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Library
