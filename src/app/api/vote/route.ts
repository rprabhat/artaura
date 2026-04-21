import { NextResponse } from 'next/server'
import type { VoteRequest, VoteResponse } from '@/lib/types'

const votes = new Map<string, { vote: 'endorse' | 'pass'; email: string }>()
const submissionVotes = new Map<string, { endorsementCount: number; passCount: number }>()

function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as VoteRequest
    const { submissionId, voterEmail, vote } = body

    if (!submissionId || !voterEmail || !vote) {
      return NextResponse.json<VoteResponse>(
        { success: false, endorsementCount: 0, passCount: 0, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    if (!validateEmail(voterEmail)) {
      return NextResponse.json<VoteResponse>(
        { success: false, endorsementCount: 0, passCount: 0, error: 'Invalid email format' },
        { status: 400 }
      )
    }

    if (vote !== 'endorse' && vote !== 'pass') {
      return NextResponse.json<VoteResponse>(
        { success: false, endorsementCount: 0, passCount: 0, error: 'Vote must be "endorse" or "pass"' },
        { status: 400 }
      )
    }

    const key = `${submissionId}:${voterEmail.toLowerCase()}`
    const existingVote = votes.get(key)

    if (existingVote) {
      return NextResponse.json<VoteResponse>(
        { success: false, endorsementCount: 0, passCount: 0, error: 'Already voted on this submission' },
        { status: 409 }
      )
    }

    votes.set(key, { vote, email: voterEmail.toLowerCase() })

    const counts = submissionVotes.get(submissionId) || { endorsementCount: 0, passCount: 0 }
    if (vote === 'endorse') {
      counts.endorsementCount++
    } else {
      counts.passCount++
    }
    submissionVotes.set(submissionId, counts)

    return NextResponse.json<VoteResponse>({
      success: true,
      endorsementCount: counts.endorsementCount,
      passCount: counts.passCount
    })
  } catch {
    return NextResponse.json<VoteResponse>(
      { success: false, endorsementCount: 0, passCount: 0, error: 'Invalid request body' },
      { status: 400 }
    )
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const submissionId = searchParams.get('submissionId')

  if (!submissionId) {
    return NextResponse.json<VoteResponse>(
      { success: false, endorsementCount: 0, passCount: 0, error: 'Submission ID required' },
      { status: 400 }
    )
  }

  const counts = submissionVotes.get(submissionId) || { endorsementCount: 0, passCount: 0 }
  return NextResponse.json<VoteResponse>({
    success: true,
    endorsementCount: counts.endorsementCount,
    passCount: counts.passCount
  })
}