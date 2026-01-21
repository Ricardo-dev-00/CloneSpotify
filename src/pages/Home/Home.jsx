import { useState, useEffect } from 'react'
import Header from '../../components/Header/Header'
import MusicCard from '../../components/MusicCard/MusicCard'
import LoadingSkeleton from '../../components/LoadingSkeleton/LoadingSkeleton'
import api from '../../services/api'

const Home = () => {
  const [topTracks, setTopTracks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadTopTracks()
  }, [])

  const loadTopTracks = async () => {
    try {
      setLoading(true)
      setError(null)
      const tracks = await api.getChart(24)
      setTopTracks(tracks)
    } catch (err) {
      setError('Erro ao carregar músicas. Tente novamente.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <Header title="Início" subtitle="As músicas mais tocadas do momento" />

      <div className="px-4 md:px-8 pb-8">
        {error && (
          <div className="bg-red-500 bg-opacity-10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
            <button onClick={loadTopTracks} className="ml-4 underline hover:no-underline">
              Tentar novamente
            </button>
          </div>
        )}

        <section>
          <h2 className="text-xl md:text-2xl font-bold text-spotify-white mb-4">Top Músicas</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 md:gap-4">
            {loading
              ? Array.from({ length: 12 }).map((_, index) => (
                  <LoadingSkeleton key={index} type="card" />
                ))
              : topTracks.map((track, index) => (
                  <MusicCard key={track.id} track={track} playlist={topTracks} index={index} />
                ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Home
