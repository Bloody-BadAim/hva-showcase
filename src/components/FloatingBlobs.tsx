export function FloatingBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="animate-blob-1 absolute w-72 h-72 md:w-96 md:h-96 rounded-full opacity-30 blur-3xl"
        style={{ background: '#10b981', top: '10%', left: '10%' }}
      />
      <div
        className="animate-blob-2 absolute w-64 h-64 md:w-80 md:h-80 rounded-full opacity-30 blur-3xl"
        style={{ background: '#8b5cf6', top: '50%', right: '10%' }}
      />
      <div
        className="animate-blob-3 absolute w-56 h-56 md:w-72 md:h-72 rounded-full opacity-25 blur-3xl"
        style={{ background: '#ec4899', bottom: '10%', left: '40%' }}
      />
    </div>
  )
}
