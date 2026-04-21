'use client';

import { useApp } from '@/lib/AppContext';
import { Card, Badge } from '@/components/ui';
import { regionLabels } from '@/lib/mock-data';

export default function GalleryPage() {
  const { getApprovedInstallations, artworks, councilReviews, installations } = useApp();

  const installedArtworks = artworks.filter(artwork => {
    const review = councilReviews.find(r => r.artworkId === artwork.id);
    const installation = installations.find(i => i.artworkId === artwork.id);
    return review?.approved && installation?.status === 'installed';
  }).map(artwork => ({
    ...artwork,
    installation: installations.find(i => i.artworkId === artwork.id),
  }));

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Community Mural Gallery</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore the beautiful murals that have transformed construction barriers into 
            community art installations across the region.
          </p>
        </div>

        {installedArtworks.length === 0 ? (
          <Card className="text-center py-16">
            <span className="text-6xl mb-4 block">🎨</span>
            <h2 className="text-xl font-semibold mb-2">No installations yet</h2>
            <p className="text-gray-600">
              Be the first to transform a barrier into art! Submit your artwork today.
            </p>
          </Card>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {installedArtworks.map(artwork => (
              <Card key={artwork.id} padding="none" className="overflow-hidden group">
                <div className="aspect-[4/3] bg-gradient-to-br from-purple-100 to-teal-100 relative overflow-hidden">
                  {artwork.imageData ? (
                    <img
                      src={artwork.imageData}
                      alt={artwork.title}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-6xl">🖼️</span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <Badge variant="success">Installed</Badge>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{artwork.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">by {artwork.artistName}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-2">
                    <span className="text-xs px-2 py-0.5 bg-gray-100 rounded">
                      {regionLabels[artwork.region]}
                    </span>
                    {artwork.medium && (
                      <span className="text-xs px-2 py-0.5 bg-teal-50 text-teal-700 rounded">
                        {artwork.medium}
                      </span>
                    )}
                  </div>

                  {artwork.culturalTags && artwork.culturalTags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {artwork.culturalTags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-xs text-purple-600">#{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}