const LoadingSkeleton = ({ type = 'card' }) => {
  if (type === 'card') {
    return (
      <div className="bg-spotify-gray p-4 rounded-lg animate-pulse">
        <div className="w-full aspect-square bg-spotify-gray-hover rounded-md mb-4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-spotify-gray-hover rounded w-3/4"></div>
          <div className="h-3 bg-spotify-gray-hover rounded w-1/2"></div>
        </div>
      </div>
    )
  }

  if (type === 'row') {
    return (
      <div className="flex items-center gap-4 p-3 rounded-md animate-pulse">
        <div className="w-12 h-12 bg-spotify-gray-hover rounded"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-spotify-gray-hover rounded w-1/2"></div>
          <div className="h-3 bg-spotify-gray-hover rounded w-1/3"></div>
        </div>
      </div>
    )
  }

  return null
}

export default LoadingSkeleton
