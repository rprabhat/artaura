import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="max-w-4xl mx-auto py-24 px-4 text-center">
        <h1 className="text-5xl font-bold text-zinc-900 mb-6">
          Community-Driven Art Platform
        </h1>
        <p className="text-xl text-zinc-600 mb-12 max-w-2xl mx-auto">
          Artaura connects artists with communities. Submit your work, get endorsed by fellow artists, 
          and showcase your art to the world.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/gallery"
            className="px-6 py-3 bg-zinc-900 text-white rounded-lg font-medium hover:bg-zinc-800 transition-colors"
          >
            Browse Gallery
          </Link>
          <Link
            href="/vote"
            className="px-6 py-3 bg-white text-zinc-900 border border-zinc-300 rounded-lg font-medium hover:bg-zinc-50 transition-colors"
          >
            Vote on Art
          </Link>
          <Link
            href="/submit"
            className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Submit Artwork
          </Link>
        </div>
        
        <div className="mt-24 grid gap-8 sm:grid-cols-3">
          <div className="bg-white rounded-lg shadow border border-zinc-200 p-6">
            <p className="text-3xl font-bold text-zinc-900 mb-2">127</p>
            <p className="text-zinc-600">Artists</p>
          </div>
          <div className="bg-white rounded-lg shadow border border-zinc-200 p-6">
            <p className="text-3xl font-bold text-zinc-900 mb-2">432</p>
            <p className="text-zinc-600">Artworks</p>
          </div>
          <div className="bg-white rounded-lg shadow border border-zinc-200 p-6">
            <p className="text-3xl font-bold text-zinc-900 mb-2">89</p>
            <p className="text-zinc-600">Events</p>
          </div>
        </div>
      </div>
    </div>
  );
}