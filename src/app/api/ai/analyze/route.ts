import { NextResponse } from 'next/server'
import { analyzeSubmission, type AnalysisResult } from '@/lib/ai-service'

export interface AnalyzeRequest {
  submissionId: string
  imageUrl: string
  artistStatement: string
}

export interface AnalyzeResponse {
  success: boolean
  submissionId: string
  analysis?: AnalysisResult['analysis']
  error?: string
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as AnalyzeRequest
    const { submissionId, imageUrl, artistStatement } = body

    if (!submissionId || !imageUrl || !artistStatement) {
      return NextResponse.json<AnalyzeResponse>(
        { success: false, submissionId: '', error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const result = await analyzeSubmission(submissionId, imageUrl, artistStatement)

    return NextResponse.json<AnalyzeResponse>({
      success: true,
      submissionId,
      analysis: result.analysis,
    })
  } catch (error) {
    console.error('AI analyze endpoint error:', error)
    return NextResponse.json<AnalyzeResponse>(
      { success: false, submissionId: '', error: 'Analysis failed' },
      { status: 500 }
    )
  }
}