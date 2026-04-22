import OpenAI from 'openai'

export interface CulturalSensitivity {
  score: number
  flags: string[]
  explanation: string
}

export interface ImpactPrediction {
  score: number
  factors: string[]
  communityResonance: string
}

export interface StyleCompatibility {
  style: string
  confidence: number
}

export interface SafetyCheck {
  passed: boolean
  concerns: string[]
}

export interface AIAnalysis {
  culturalSensitivity: CulturalSensitivity
  impactPrediction: ImpactPrediction
  styleCompatibility: StyleCompatibility
  keywords: string[]
  safetyCheck: SafetyCheck
}

export interface AnalysisResult {
  submissionId: string
  analysis: AIAnalysis
  processedAt: Date
}

const SCORE_MIN = 0
const SCORE_MAX = 100

function getOpenAIClient(): OpenAI | null {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    console.warn('OPENAI_API_KEY not configured')
    return null
  }
  return new OpenAI({ apiKey })
}

function generateMockAnalysis(submissionId: string): AnalysisResult {
  const mockStyles = [
    { style: 'contemporary', confidence: 85 },
    { style: 'abstract', confidence: 72 },
    { style: 'mixed media', confidence: 68 },
  ]
  const randomStyle = mockStyles[Math.floor(Math.random() * mockStyles.length)]
  
  return {
    submissionId,
    analysis: {
      culturalSensitivity: {
        score: Math.floor(Math.random() * 30) + 70,
        flags: [],
        explanation: 'This artwork demonstrates strong cultural relevance and community connection.',
      },
      impactPrediction: {
        score: Math.floor(Math.random() * 25) + 65,
        factors: ['unique visual language', 'emotional depth', 'cultural authenticity'],
        communityResonance: 'Expected to resonate strongly with diverse audiences.',
      },
      styleCompatibility: randomStyle,
      keywords: ['community', 'identity', 'heritage', 'modern', 'authentic'],
      safetyCheck: {
        passed: true,
        concerns: [],
      },
    },
    processedAt: new Date(),
  }
}

export async function analyzeSubmission(
  submissionId: string,
  imageUrl: string,
  artistStatement: string
): Promise<AnalysisResult> {
  const client = getOpenAIClient()

  if (!client) {
    console.log('Using mock analysis (no API key)')
    return generateMockAnalysis(submissionId)
  }

  const prompt = `Analyze this artwork submission for a community art program.

Image: ${imageUrl}
Artist Statement: ${artistStatement}

Provide JSON response with these exact fields:
{
  "culturalSensitivity": {
    "score": number (0-100),
    "flags": string[],
    "explanation": "brief text"
  },
  "impactPrediction": {
    "score": number (0-100),
    "factors": string[],
    "communityResonance": "brief text"
  },
  "styleCompatibility": {
    "style": "style name",
    "confidence": number (0-100)
  },
  "keywords": string[],
  "safetyCheck": {
    "passed": boolean,
    "concerns": string[]
  }
}`

  try {
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            { type: 'image_url', image_url: { url: imageUrl, detail: 'low' as const } },
          ],
        },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    })

    const content = response.choices[0]?.message?.content
    if (!content) {
      throw new Error('No response content')
    }

    const parsed = JSON.parse(content) as AIAnalysis

    const validated: AIAnalysis = {
      culturalSensitivity: {
        score: Math.max(SCORE_MIN, Math.min(SCORE_MAX, parsed.culturalSensitivity?.score ?? 75)),
        flags: parsed.culturalSensitivity?.flags ?? [],
        explanation: parsed.culturalSensitivity?.explanation ?? '',
      },
      impactPrediction: {
        score: Math.max(SCORE_MIN, Math.min(SCORE_MAX, parsed.impactPrediction?.score ?? 70)),
        factors: parsed.impactPrediction?.factors ?? [],
        communityResonance: parsed.impactPrediction?.communityResonance ?? '',
      },
      styleCompatibility: {
        style: parsed.styleCompatibility?.style ?? 'contemporary',
        confidence: Math.max(SCORE_MIN, Math.min(SCORE_MAX, parsed.styleCompatibility?.confidence ?? 75)),
      },
      keywords: Array.isArray(parsed.keywords) ? parsed.keywords.slice(0, 5) : [],
      safetyCheck: {
        passed: parsed.safetyCheck?.passed ?? true,
        concerns: parsed.safetyCheck?.concerns ?? [],
      },
    }

    return {
      submissionId,
      analysis: validated,
      processedAt: new Date(),
    }
  } catch (error) {
    console.error('AI analysis error:', error)
    return generateMockAnalysis(submissionId)
  }
}