const Header = ({ title, subtitle }) => {
  return (
    <header className="bg-gradient-to-b from-spotify-gray-hover to-transparent p-4 md:p-8">
      <h1 className="text-2xl md:text-4xl font-bold text-spotify-white mb-1 md:mb-2">{title}</h1>
      {subtitle && <p className="text-sm md:text-base text-spotify-text-gray">{subtitle}</p>}
    </header>
  )
}

export default Header
