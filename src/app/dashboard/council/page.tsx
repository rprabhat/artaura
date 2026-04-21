'use client'

import { useState, useEffect } from 'react'
import type { Submission } from '@/lib/types'

export default function CouncilDashboard() {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)
  const [showThresholdMet, setShowThresholdMet] = useState(false)
  const [sortByEndorsements, setSortByEndorsements] = useState(true)

  useEffect(() => {
    fetchSubmissions()
  }, [showThresholdMet])

  const fetchSubmissions = async () => {
    try {
      const url = showThresholdMet 
        ? '/api/submissions?status=pending&thresholdMet=true'
        : '/api/submissions?status=pending'
      const res = await fetch(url)
      const data = await res.json()
      setSubmissions(data)
    } catch (err) {
      console.error('Failed to fetch submissions:', err)
    } finally {
      setLoading(false)
    }
  }

  const sortedSubmissions = [...submissions].sort((a, b) => {
    if (sortByEndorsements) {
      return b.endorsementCount - a.endorsementCount
    }
    return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
  })

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-zinc-300 border-t-zinc-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-zinc-600">Loading council dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-900 mb-2">Council Dashboard</h1>
          <p className="text-zinc-600">Review community voting results</p>
        </header>

        <div className="flex flex-wrap items-center gap-4 mb-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showThresholdMet}
              onChange={(e) => setShowThresholdMet(e.target.checked)}
              className="w-4 h-4 rounded border-zinc-300 text-green-600 focus:ring-green-500"
            />
            <span className="text-sm font-medium text-zinc-700">Threshold Met Only</span>
          </label>

          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm text-zinc-500">Sort by:</span>
            <select
              value={sortByEndorsements ? 'endorsements' : 'date'}
              onChange={(e) => setSortByEndorsements(e.target.value === 'endorsements')}
              className="px-3 py-1.5 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-500"
            >
              <option value="endorsements">Endorsement Count</option>
              <option value="date">Submission Date</option>
            </select>
          </div>
        </div>

        {sortedSubmissions.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-zinc-200">
            <p className="text-zinc-600">
              {showThresholdMet 
                ? 'No submissions have met the community threshold yet.'
                : 'No pending submissions to review.'}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow border border-zinc-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-zinc-50 border-b border-zinc-200">
                  <tr>
                    <th className="text-left px-4 py-3 text-sm font-medium text-zinc-600">Artwork</th>
                    <th className="text-left px-4 py-3 text-sm font-medium text-zinc-600">Artist</th>
                    <th className="text-left px-4 py-3 text-sm font-medium text-zinc-600">Statement</th>
                    <th className="text-center px-4 py-3 text-sm font-medium text-zinc-600">Endorsements</th>
                    <th className="text-center px-4 py-3 text-sm font-medium text-zinc-600">Passes</th>
                    <th className="text-center px-4 py-3 text-sm font-medium text-zinc-600">Threshold</th>
                    <th className="text-left px-4 py-3 text-sm font-medium text-zinc-600">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {sortedSubmissions.map((submission) => (
                    <tr key={submission.id} className="hover:bg-zinc-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={submission.artwork.imageUrl}
                            alt={submission.artwork.title}
                            className="w-12 h-12 object-cover rounded"
                          />
                          <div>
                            <p className="font-medium text-zinc-900">{submission.artwork.title}</p>
                            <p className="text-xs text-zinc-500">{submission.artwork.medium}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-zinc-900">{submission.artist?.name}</p>
                        <p className="text-xs text-zinc-500">{submission.artist?.location}</p>
                      </td>
                      <td className="px-4 py-3 max-w-xs">
                        <p className="text-sm text-zinc-600 truncate">{submission.statement}</p>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-green-600 font-semibold">{submission.endorsementCount}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-zinc-500">{submission.passCount}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-sm text-zinc-500">
                          {submission.endorsementCount} / {submission.communityThreshold}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {submission.thresholdMet ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                            ✓ Met
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-zinc-100 text-zinc-600">
                            Pending
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between text-sm text-zinc-500">
          <p>{sortedSubmissions.length} submission{sortedSubmissions.length !== 1 ? 's' : ''} shown</p>
          <p>
            {submissions.filter(s => s.thresholdMet).length} meeting threshold
          </p>
        </div>
      </div>
    </div>
  )
}