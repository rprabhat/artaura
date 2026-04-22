export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-zinc-900 mb-4">Art Gallery</h1>
        <p className="text-zinc-600 mb-8">
          Browse artworks from Artaura artists.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-lg shadow border border-zinc-200 overflow-hidden">
              <div className="relative h-48">
                <img
                  src={`https://picsum.photos/seed/gallery${i}/400/300`}
                  alt={`Artwork ${i}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <p className="font-medium text-zinc-900">Gallery Piece {i}</p>
                <p className="text-sm text-zinc-500">Artist Name</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}