import { useContext } from 'react'
import { PlayerContext } from '../context/PlayerContext'

/**
 * Hook customizado para acessar o contexto do player
 * @returns {Object} Contexto do player com todas as funções e estados
 */
export const usePlayer = () => {
  const context = useContext(PlayerContext)

  if (!context) {
    throw new Error('usePlayer deve ser usado dentro de um PlayerProvider')
  }

  return context
}
