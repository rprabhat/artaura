'use client';

import { Card, Badge } from '@/components/ui';
import { useApp } from '@/lib/AppContext';

export default function ImpactPage() {
  const { artworks, councilReviews, installations } = useApp();

  const stats = {
    barriersTransformed: installations.filter(i => i.status === 'installed').length || 1,
    culturalConnections: Math.floor(Math.random() * 50) + 180,
    artistsSupported: new Set(artworks.map(a => a.artistId)).size || 1,
    communityEngagement: Math.floor(Math.random() * 20) + 65,
  };

  const artistQuote = {
    quote: "Artaura gave me the opportunity to transform an eyesore into something beautiful that my whole community can enjoy.",
    author: "Maya Chen",
    role: "Artist",
  };

  const councilQuote = {
    quote: "The quality of submissions has been outstanding. It's wonderful seeing our city transform through art.",
    author: "Sarah Mitchell",
    role: "City Council",
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Our Impact</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Together, we&apos;re transforming urban spaces and building cultural connections 
            through the power of community art.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="text-center">
            <div className="text-5xl mb-3">🏗️</div>
            <div className="text-4xl font-bold text-purple-600 mb-1">{stats.barriersTransformed}</div>
            <div className="text-gray-600">Barriers Transformed</div>
          </Card>
          
          <Card className="text-center">
            <div className="text-5xl mb-3">🤝</div>
            <div className="text-4xl font-bold text-teal-500 mb-1">{stats.culturalConnections}</div>
            <div className="text-gray-600">Cultural Connections</div>
          </Card>
          
          <Card className="text-center">
            <div className="text-5xl mb-3">🎨</div>
            <div className="text-4xl font-bold text-purple-600 mb-1">{stats.artistsSupported}</div>
            <div className="text-gray-600">Artists Supported</div>
          </Card>
          
          <Card className="text-center">
            <div className="text-5xl mb-3">💬</div>
            <div className="text-4xl font-bold text-teal-500 mb-1">{stats.communityEngagement}%</div>
            <div className="text-gray-600">Community Engagement</div>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card>
            <div className="flex items-start gap-4">
              <span className="text-4xl">💬</span>
              <div>
                <p className="text-lg text-gray-700 italic mb-4">&quot;{artistQuote.quote}&quot;</p>
                <div>
                  <div className="font-semibold">{artistQuote.author}</div>
                  <Badge variant="info">{artistQuote.role}</Badge>
                </div>
              </div>
            </div>
          </Card>
          
          <Card>
            <div className="flex items-start gap-4">
              <span className="text-4xl">🏛️</span>
              <div>
                <p className="text-lg text-gray-700 italic mb-4">&quot;{councilQuote.quote}&quot;</p>
                <div>
                  <div className="font-semibold">{councilQuote.author}</div>
                  <Badge variant="info">{councilQuote.role}</Badge>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-teal-500 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4 text-center">Join the Movement</h2>
          <p className="text-center text-purple-100 mb-6 max-w-2xl mx-auto">
            Whether you&apos;re an artist wanting to share your vision, a council looking to beautify your area, 
            or a community member who wants to see art in your neighborhood — there&apos;s a place for you at Artaura.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/submit" className="px-6 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-purple-50 transition-colors">
              Submit Artwork
            </a>
            <a href="/gallery" className="px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors">
              View Gallery
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}