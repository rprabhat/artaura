'use client'

import { useState, useEffect } from 'react'
import type { Submission, VoteResponse } from '@/lib/types'

export default function VotePage() {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null)
  const [email, setEmail] = useState('')
  const [voting, setVoting] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [currentCounts, setCurrentCounts] = useState<{ endorse: number; pass: number }>({ endorse: 0, pass: 0 })

  useEffect(() => {
    fetchSubmissions()
  }, [])

  const fetchSubmissions = async () => {
    try {
      const res = await fetch('/api/submissions?status=pending')
      const data = await res.json()
      setSubmissions(data)
    } catch {
      setMessage({ type: 'error', text: 'Failed to load submissions' })
    } finally {
      setLoading(false)
    }
  }

  const handleVote = async (voteType: 'endorse' | 'pass') => {
    if (!selectedSubmission || !email) {
      setMessage({ type: 'error', text: 'Please enter your email address' })
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setMessage({ type: 'error', text: 'Please enter a valid email address' })
      return
    }

    setVoting(true)
    setMessage(null)

    try {
      const res = await fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionId: selectedSubmission.id,
          voterEmail: email,
          vote: voteType
        })
      })

      const data: VoteResponse = await res.json()

      if (data.success) {
        setMessage({ type: 'success', text: `Thank you for voting! ${voteType === 'endorse' ? 'Endorsed' : 'Passed'}.` })
        setCurrentCounts({ endorse: data.endorsementCount, pass: data.passCount })
        
        setSubmissions(prev => 
          prev.map(s => 
            s.id === selectedSubmission.id 
              ? { ...s, endorsementCount: data.endorsementCount, passCount: data.passCount }
              : s
          )
        )
        
        setSelectedSubmission(null)
        setEmail('')
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to record vote' })
      }
    } catch {
      setMessage({ type: 'error', text: 'Failed to submit vote' })
    } finally {
      setVoting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-zinc-300 border-t-zinc-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-zinc-600">Loading submissions...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-zinc-900 mb-2">Community Voting</h1>
          <p className="text-zinc-600">Review and vote on pending artwork submissions</p>
        </header>

        {message && (
          <div className={`p-4 rounded-lg mb-6 ${message.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
            {message.text}
          </div>
        )}

        {submissions.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-zinc-200">
            <p className="text-zinc-600">No pending submissions to vote on.</p>
          </div>
        ) : selectedSubmission ? (
          <div className="bg-white rounded-lg shadow-lg border border-zinc-200 overflow-hidden">
            <div className="relative h-64 sm:h-80">
              <img
                src={selectedSubmission.artwork.imageUrl}
                alt={selectedSubmission.artwork.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <button
                onClick={() => setSelectedSubmission(null)}
                className="text-sm text-zinc-500 hover:text-zinc-700 mb-4 flex items-center gap-1"
              >
                ← Back to submissions
              </button>
              
              <h2 className="text-2xl font-bold text-zinc-900 mb-1">{selectedSubmission.artwork.title}</h2>
              <p className="text-zinc-600 mb-4">{selectedSubmission.artwork.medium} • {selectedSubmission.artwork.year}</p>
              
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-zinc-200 rounded-full flex items-center justify-center">
                  <span className="text-lg font-medium text-zinc-600">
                    {selectedSubmission.artist?.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-zinc-900">{selectedSubmission.artist?.name}</p>
                  <p className="text-sm text-zinc-500">{selectedSubmission.artist?.location}</p>
                </div>
              </div>
              
              <div className="bg-zinc-50 p-4 rounded-lg mb-6">
                <p className="text-zinc-700 italic">&ldquo;{selectedSubmission.statement}&rdquo;</p>
              </div>
              
              <div className="border-t border-zinc-200 pt-6">
                <p className="text-sm font-medium text-zinc-700 mb-3">Your email (required for verification):</p>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-2 border border-zinc-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-zinc-500"
                />
                
                <div className="flex gap-3">
                  <button
                    onClick={() => handleVote('endorse')}
                    disabled={voting}
                    className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {voting ? 'Submitting...' : '✓ Endorse'}
                  </button>
                  <button
                    onClick={() => handleVote('pass')}
                    disabled={voting}
                    className="flex-1 bg-zinc-200 text-zinc-700 py-3 px-6 rounded-lg font-medium hover:bg-zinc-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {voting ? 'Submitting...' : 'Pass'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {submissions.map((submission) => (
              <button
                key={submission.id}
                onClick={() => setSelectedSubmission(submission)}
                className="bg-white rounded-lg shadow border border-zinc-200 overflow-hidden text-left hover:shadow-md transition-shadow"
              >
                <div className="relative h-48">
                  <img
                    src={submission.artwork.imageUrl}
                    alt={submission.artwork.title}
                    className="w-full h-full object-cover"
                  />
                  {submission.thresholdMet && (
                    <span className="absolute top-3 right-3 bg-green-600 text-white text-xs px-2 py-1 rounded-full">
                      Threshold Met
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-zinc-900 mb-1">{submission.artwork.title}</h3>
                  <p className="text-sm text-zinc-600 mb-2">{submission.artist?.name}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-green-600 font-medium">✓ {submission.endorsementCount} endorsements</span>
                    <span className="text-zinc-400">✗ {submission.passCount} passes</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}