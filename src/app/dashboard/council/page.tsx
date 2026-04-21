'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Button, Card, Badge, ScoreCard, Textarea } from '@/components/ui';
import { useApp } from '@/lib/AppContext';
import { regionLabels } from '@/lib/mock-data';

const MapContainer = dynamic(
  () => import('react-leaflet').then(mod => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then(mod => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then(mod => mod.Marker),
  { ssr: false }
);

export default function CouncilDashboard() {
  const { 
    getPendingCouncilSubmissions, 
    councilReviews, 
    updateCouncilReview, 
    updateInstallation, 
    artworks,
    installations 
  } = useApp();
  
  const [selectedArtwork, setSelectedArtwork] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  const pendingSubmissions = getPendingCouncilSubmissions();
  const approvedReviews = councilReviews.filter(r => r.approved);
  const rejectedReviews = councilReviews.filter(r => !r.approved);

  const handleApprove = (artworkId: string) => {
    updateCouncilReview({
      artworkId,
      approved: true,
      notes: notes || 'Approved for installation.',
      reviewedBy: 'Council Reviewer',
    });
    
    updateInstallation({
      id: `install-${artworkId}`,
      artworkId,
      status: 'pending',
      artistNotified: false,
    });
    
    setSelectedArtwork(null);
    setNotes('');
  };

  const handleReject = (artworkId: string) => {
    updateCouncilReview({
      artworkId,
      approved: false,
      notes: notes || 'Not approved at this time.',
      reviewedBy: 'Council Reviewer',
    });
    
    setSelectedArtwork(null);
    setNotes('');
  };

  const handleMarkInstalled = (artworkId: string) => {
    const installationId = `install-${artworkId}`;
    updateInstallation({
      id: installationId,
      artworkId,
      status: 'installed',
      installedAt: new Date(),
      artistNotified: true,
      notifiedAt: new Date(),
      latitude: -33.8688 + Math.random() * 0.1,
      longitude: 151.2093 + Math.random() * 0.1,
      address: 'Approved Location',
    });
  };

  const getArtwork = (artworkId: string) => artworks.find(a => a.id === artworkId);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Council Dashboard</h1>
          <p className="text-gray-600">Review artwork submissions and track installations.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Pending Review ({pendingSubmissions.length})
            </h2>
            
            {pendingSubmissions.length === 0 ? (
              <Card className="text-center py-12">
                <span className="text-5xl mb-4 block">✅</span>
                <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
                <p className="text-gray-600">No submissions pending council review.</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {pendingSubmissions.map(({ artwork, analysis }) => (
                  <Card 
                    key={artwork.id}
                    className={selectedArtwork === artwork.id ? 'ring-2 ring-purple-500' : ''}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{artwork.title}</h3>
                        <p className="text-sm text-gray-600">by {artwork.artistName}</p>
                      </div>
                      <Badge variant="warning">Pending</Badge>
                    </div>

                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {artwork.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="text-xs px-2 py-1 bg-gray-100 rounded">
                        {regionLabels[artwork.region]}
                      </span>
                      {artwork.culturalTags?.map(tag => (
                        <span key={tag} className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {selectedArtwork === artwork.id ? (
                      <div className="border-t pt-4 mt-4">
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold mb-2">AI Analysis</h4>
                          <div className="grid grid-cols-3 gap-2 mb-3">
                            <ScoreCard
                              label="Cultural"
                              score={analysis.culturalSensitivityScore}
                            />
                            <ScoreCard
                              label="Impact"
                              score={analysis.impactPredictionScore}
                            />
                            <ScoreCard
                              label="Style"
                              score={analysis.styleCompatibilityScore}
                            />
                          </div>
                          <p className="text-sm text-gray-600">{analysis.explanation}</p>
                        </div>

                        <Textarea
                          label="Review Notes"
                          value={notes}
                          onChange={e => setNotes(e.target.value)}
                          placeholder="Add notes about your decision..."
                          rows={3}
                        />

                        <div className="flex gap-2 mt-4">
                          <Button onClick={() => handleApprove(artwork.id)}>
                            Approve
                          </Button>
                          <Button variant="danger" onClick={() => handleReject(artwork.id)}>
                            Reject
                          </Button>
                          <Button variant="ghost" onClick={() => setSelectedArtwork(null)}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button variant="outline" size="sm" onClick={() => setSelectedArtwork(artwork.id)}>
                        Review
                      </Button>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">
              Installation Tracking ({approvedReviews.length} approved)
            </h2>
            
            <div className="space-y-4">
              {approvedReviews.map(review => {
                const artwork = getArtwork(review.artworkId);
                if (!artwork) return null;
                
                const installation = installations.find(i => i.artworkId === review.artworkId);
                const isInstalled = installation?.status === 'installed';

                return (
                  <Card key={review.id}>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{artwork.title}</h3>
                        <p className="text-sm text-gray-600">by {artwork.artistName}</p>
                      </div>
                      <Badge variant={isInstalled ? 'success' : 'info'}>
                        {isInstalled ? 'Installed' : 'Pending Install'}
                      </Badge>
                    </div>

                    {review.notes && (
                      <p className="text-sm text-gray-600 mb-3">{review.notes}</p>
                    )}

                    {!isInstalled && (
                      <Button size="sm" variant="secondary" onClick={() => handleMarkInstalled(artwork.id)}>
                        Mark as Installed
                      </Button>
                    )}

                    {isInstalled && installation?.latitude && installation?.longitude && (
                      <div className="mt-3 h-32 bg-gray-100 rounded overflow-hidden">
                        <div className="text-xs text-gray-500 p-2">
                          📍 {installation.address || 'Location recorded'}
                        </div>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>

            <h2 className="text-xl font-semibold mb-4 mt-8">
              Rejected ({rejectedReviews.length})
            </h2>
            
            <div className="space-y-4">
              {rejectedReviews.map(review => {
                const artwork = getArtwork(review.artworkId);
                if (!artwork) return null;

                return (
                  <Card key={review.id}>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold">{artwork.title}</h3>
                        <p className="text-sm text-gray-600">by {artwork.artistName}</p>
                      </div>
                      <Badge variant="error">Rejected</Badge>
                    </div>
                    {review.notes && (
                      <p className="text-sm text-gray-600">{review.notes}</p>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}