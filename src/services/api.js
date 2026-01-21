const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.deezer.com'
const CORS_PROXY = 'https://corsproxy.io/?'

/**
 * Serviço para comunicação com a API do Deezer
 */
class DeezerAPI {
  /**
   * Busca músicas por termo de pesquisa
   * @param {string} query - Termo de pesquisa
   * @param {number} limit - Limite de resultados
   * @returns {Promise<Array>} Lista de músicas
   */
  async searchTracks(query, limit = 20) {
    try {
      const url = `${CORS_PROXY}${encodeURIComponent(`${API_BASE_URL}/search?q=${encodeURIComponent(query)}&limit=${limit}`)}`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Erro ao buscar músicas')
      }

      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Erro na busca:', error)
      throw error
    }
  }

  /**
   * Busca músicas de um gênero específico
   * @param {number} genreId - ID do gênero
   * @returns {Promise<Array>} Lista de músicas
   */
  async getGenreRadio(genreId) {
    try {
      const url = `${CORS_PROXY}${encodeURIComponent(`${API_BASE_URL}/radio/${genreId}/tracks?limit=20`)}`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Erro ao buscar músicas do gênero')
      }

      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Erro ao buscar gênero:', error)
      throw error
    }
  }

  /**
   * Busca chart (top músicas)
   * @param {number} limit - Limite de resultados
   * @returns {Promise<Array>} Lista de músicas
   */
  async getChart(limit = 20) {
    try {
      const url = `${CORS_PROXY}${encodeURIComponent(`${API_BASE_URL}/chart/0/tracks?limit=${limit}`)}`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Erro ao buscar chart')
      }

      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Erro ao buscar chart:', error)
      throw error
    }
  }

  /**
   * Busca artista por ID
   * @param {number} artistId - ID do artista
   * @returns {Promise<Object>} Dados do artista
   */
  async getArtist(artistId) {
    try {
      const url = `${CORS_PROXY}${encodeURIComponent(`${API_BASE_URL}/artist/${artistId}`)}`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Erro ao buscar artista')
      }

      return await response.json()
    } catch (error) {
      console.error('Erro ao buscar artista:', error)
      throw error
    }
  }

  /**
   * Busca top músicas de um artista
   * @param {number} artistId - ID do artista
   * @param {number} limit - Limite de resultados
   * @returns {Promise<Array>} Lista de músicas
   */
  async getArtistTopTracks(artistId, limit = 10) {
    try {
      const url = `${CORS_PROXY}${encodeURIComponent(`${API_BASE_URL}/artist/${artistId}/top?limit=${limit}`)}`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Erro ao buscar top músicas do artista')
      }

      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Erro ao buscar top músicas:', error)
      throw error
    }
  }
}

export default new DeezerAPI()
