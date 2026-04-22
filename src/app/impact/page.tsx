export default function ImpactPage() {
  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-zinc-900 mb-4">Our Impact</h1>
        <p className="text-zinc-600 mb-8">
          See how Artaura is making a difference in the art community.
        </p>
        <div className="grid gap-6 sm:grid-cols-3 mb-8">
          <div className="bg-white rounded-lg shadow border border-zinc-200 p-6">
            <p className="text-4xl font-bold text-zinc-900 mb-2">127</p>
            <p className="text-zinc-600">Artists Supported</p>
          </div>
          <div className="bg-white rounded-lg shadow border border-zinc-200 p-6">
            <p className="text-4xl font-bold text-zinc-900 mb-2">432</p>
            <p className="text-zinc-600">Artworks Showcased</p>
          </div>
          <div className="bg-white rounded-lg shadow border border-zinc-200 p-6">
            <p className="text-4xl font-bold text-zinc-900 mb-2">89</p>
            <p className="text-zinc-600">Community Events</p>
          </div>
        </div>
      </div>
    </div>
  )
}