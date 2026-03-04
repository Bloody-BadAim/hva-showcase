export function Footer() {
  return (
    <footer className="bg-white py-8 px-6 text-center">
      <p className="text-gray-500 text-sm">
        Gebouwd door{' '}
        <a
          href="https://matmat.me"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-700 hover:text-[#1a1a1a] font-medium transition-colors"
        >
          Matin
        </a>
      </p>
      <p className="text-gray-500 text-xs mt-2">
        Dit is geen officiële HvA website
      </p>
      <p className="text-xs mt-2">❤️</p>
    </footer>
  )
}
