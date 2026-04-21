'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { Button, Card, Badge, ScoreCard } from '@/components/ui';
import { useApp } from '@/lib/AppContext';
import { regionLabels } from '@/lib/mock-data';

function ArtistDashboardContent() {
  const { useSearchParams } = require('next/navigation');
  const searchParams = useSearchParams();
  const { artworks, analyses, installations, getArtworkStatus } = useApp();

  const submittedId = searchParams.get('submitted');
  const revisionId = searchParams.get('revision');

  const latestSubmission = submittedId || revisionId;
  const needsRevision = !!revisionId;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Artist Dashboard</h1>
          <p className="text-gray-600">Track your submissions and AI analysis results.</p>
        </div>

        {latestSubmission && (
          <Card className="mb-6 border-2 border-purple-200 bg-purple-50">
            <div className="flex items-start gap-4">
              <span className="text-3xl">{needsRevision ? '⚠️' : '✅'}</span>
              <div>
                <h2 className="text-xl font-semibold mb-1">
                  {needsRevision ? 'Revision Required' : 'Submission Received!'}
                </h2>
                <p className="text-gray-600 mb-3">
                  {needsRevision
                    ? 'Your artwork needs some revisions. Check the analysis below for feedback.'
                    : 'Your artwork has passed AI analysis and is pending council review.'}
                </p>
                {needsRevision && (
                  <Link href="/submit">
                    <Button size="sm">Revise and Resubmit</Button>
                  </Link>
                )}
              </div>
            </div>
          </Card>
        )}

        <h2 className="text-xl font-semibold mb-4">Your Submissions</h2>
        
        {artworks.length === 0 ? (
          <Card className="text-center py-12">
            <span className="text-5xl mb-4 block">🎨</span>
            <h3 className="text-lg font-semibold mb-2">No submissions yet</h3>
            <p className="text-gray-600 mb-4">Start by submitting your first artwork!</p>
            <Link href="/submit">
              <Button>Submit Artwork</Button>
            </Link>
          </Card>
        ) : (
          <div className="space-y-6">
            {artworks.map(artwork => {
              const analysis = analyses.find(a => a.artworkId === artwork.id);
              const installation = installations.find(i => i.artworkId === artwork.id);
              const status = getArtworkStatus(artwork.id);

              const statusConfig = {
                pending: { variant: 'default' as const, label: 'Pending AI Review' },
                ai_reviewed: { variant: 'info' as const, label: 'AI Review Complete' },
                council_pending: { variant: 'warning' as const, label: 'Pending Council' },
                approved: { variant: 'success' as const, label: 'Approved' },
                rejected: { variant: 'error' as const, label: 'Rejected' },
                installed: { variant: 'success' as const, label: 'Installed' },
              };

              const statusInfo = statusConfig[status];

              return (
                <Card key={artwork.id} className="overflow-hidden">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-48 flex-shrink-0">
                      {artwork.imageData ? (
                        <img
                          src={artwork.imageData}
                          alt={artwork.title}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-full h-32 bg-gradient-to-br from-purple-100 to-teal-100 rounded-lg flex items-center justify-center">
                          <span className="text-4xl">🖼️</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-semibold">{artwork.title}</h3>
                          <p className="text-gray-600 text-sm">by {artwork.artistName}</p>
                        </div>
                        <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                      </div>

                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {artwork.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="text-xs px-2 py-1 bg-gray-100 rounded">
                          {regionLabels[artwork.region]}
                        </span>
                        {artwork.culturalTags?.map(tag => (
                          <span key={tag} className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {analysis && (
                        <div className="border-t pt-4 mt-4">
                          <h4 className="text-sm font-semibold mb-3">AI Analysis Results</h4>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <ScoreCard
                              label="Cultural Sensitivity"
                              score={analysis.culturalSensitivityScore}
                            />
                            <ScoreCard
                              label="Impact Prediction"
                              score={analysis.impactPredictionScore}
                            />
                            <ScoreCard
                              label="Style Compatibility"
                              score={analysis.styleCompatibilityScore}
                            />
                          </div>
                          
                          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant={analysis.passed ? 'success' : 'error'}>
                                {analysis.passed ? 'PASSED' : 'NEEDS REVISION'}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600">{analysis.explanation}</p>
                          </div>

                          {analysis.keywords.length > 0 && (
                            <div className="mt-3">
                              <span className="text-xs text-gray-500">Keywords: </span>
                              {analysis.keywords.map(keyword => (
                                <span key={keyword} className="text-xs text-gray-600">
                                  #{keyword}{' '}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {installation && status === 'installed' && (
                        <div className="border-t pt-4 mt-4">
                          <div className="flex items-center gap-2">
                            <span className="text-green-600">✓</span>
                            <span className="text-sm font-medium">Installed{installation.installedAt && ` on ${installation.installedAt.toLocaleDateString()}`}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Artist Dashboard</h1>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    </div>
  );
}

export default function ArtistDashboard() {
  return (
    <Suspense fallback={<LoadingState />}>
      <ArtistDashboardContent />
    </Suspense>
  );
}