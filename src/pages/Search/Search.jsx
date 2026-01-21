import { useState } from 'react'
import Header from '../../components/Header/Header'
import MusicCard from '../../components/MusicCard/MusicCard'
import PlaylistRow from '../../components/PlaylistRow/PlaylistRow'
import LoadingSkeleton from '../../components/LoadingSkeleton/LoadingSkeleton'
import api from '../../services/api'

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [viewMode, setViewMode] = useState('grid') // 'grid' ou 'list'

  const handleSearch = async (e) => {
    e.preventDefault()

    if (!searchTerm.trim()) {
      return
    }

    try {
      setLoading(true)
      setError(null)
      const results = await api.searchTracks(searchTerm, 30)
      setSearchResults(results)
    } catch (err) {
      setError('Erro ao buscar músicas. Tente novamente.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value)
  }

  return (
    <div className="min-h-screen">
      <Header title="Buscar" subtitle="Encontre suas músicas favoritas" />

      <div className="px-4 md:px-8 pb-8">
        {/* Search form */}
        <form onSubmit={handleSearch} className="mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-2xl">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchTerm}
                onChange={handleInputChange}
                placeholder="O que você quer ouvir?"
                className="w-full bg-spotify-gray text-spotify-white px-4 py-2.5 md:py-3 pl-10 md:pl-12 rounded-full text-sm md:text-base
                  focus:outline-none focus:ring-2 focus:ring-spotify-green"
              />
              <svg
                className="w-4 h-4 md:w-5 md:h-5 text-spotify-text-gray absolute left-3 md:left-4 top-1/2 -translate-y-1/2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
            </div>
            <button
              type="submit"
              className="bg-spotify-green hover:bg-opacity-90 text-black font-semibold px-6 md:px-8 py-2.5 md:py-3 rounded-full transition-all text-sm md:text-base"
            >
              Buscar
            </button>
          </div>
        </form>

        {/* View mode toggle */}
        {searchResults.length > 0 && !loading && (
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl md:text-2xl font-bold text-spotify-white">Resultados</h2>
            <div className="flex gap-1 md:gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-spotify-gray-hover text-spotify-green' : 'text-spotify-text-gray hover:text-spotify-white'}`}
                aria-label="Visualização em grade"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 11h5V5H4v6zm0 7h5v-6H4v6zm6 0h5v-6h-5v6zm6 0h5v-6h-5v6zm-6-7h5V5h-5v6zm6-6v6h5V5h-5z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-spotify-gray-hover text-spotify-green' : 'text-spotify-text-gray hover:text-spotify-white'}`}
                aria-label="Visualização em lista"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="bg-red-500 bg-opacity-10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 md:gap-4'
                : 'space-y-2'
            }
          >
            {Array.from({ length: 12 }).map((_, index) => (
              <LoadingSkeleton key={index} type={viewMode === 'grid' ? 'card' : 'row'} />
            ))}
          </div>
        )}

        {/* Search results */}
        {!loading &&
          searchResults.length > 0 &&
          (viewMode === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 md:gap-4">
              {searchResults.map((track, index) => (
                <MusicCard key={track.id} track={track} playlist={searchResults} index={index} />
              ))}
            </div>
          ) : (
            <div className="space-y-1">
              {searchResults.map((track, index) => (
                <PlaylistRow key={track.id} track={track} playlist={searchResults} index={index} />
              ))}
            </div>
          ))}

        {/* Empty state */}
        {!loading && searchResults.length === 0 && searchTerm && (
          <div className="text-center py-16">
            <svg
              className="w-16 h-16 text-spotify-text-gray mx-auto mb-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
            <p className="text-spotify-text-gray">
              Nenhum resultado encontrado para "{searchTerm}"
            </p>
          </div>
        )}

        {/* Initial state */}
        {!loading && searchResults.length === 0 && !searchTerm && (
          <div className="text-center py-16">
            <svg
              className="w-16 h-16 text-spotify-text-gray mx-auto mb-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            <p className="text-spotify-text-gray">Busque por artistas, músicas ou álbuns</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Search
