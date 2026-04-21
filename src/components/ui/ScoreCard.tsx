'use client';

import { calculateScoreColor, getScoreLabel } from '@/lib/mock-data';
import { Card } from './Card';

interface ScoreCardProps {
  label: string;
  score: number;
  description?: string;
}

export function ScoreCard({ label, score, description }: ScoreCardProps) {
  const color = calculateScoreColor(score);
  const colorStyles = {
    green: {
      bg: 'bg-green-50',
      text: 'text-green-700',
      ring: 'ring-green-200',
      bar: 'bg-green-500',
    },
    yellow: {
      bg: 'bg-yellow-50',
      text: 'text-yellow-700',
      ring: 'ring-yellow-200',
      bar: 'bg-yellow-500',
    },
    red: {
      bg: 'bg-red-50',
      text: 'text-red-700',
      ring: 'ring-red-200',
      bar: 'bg-red-500',
    },
  };

  const colors = colorStyles[color];

  return (
    <Card className={`${colors.bg} border-0`}>
      <div className="flex items-start justify-between mb-3">
        <span className="text-sm font-medium text-gray-600">{label}</span>
        <span className={`text-2xl font-bold ${colors.text}`}>{score}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
        <div
          className={`h-2 rounded-full transition-all ${colors.bar}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className={`text-xs font-medium ${colors.text}`}>{getScoreLabel(score)}</span>
      {description && (
        <p className="mt-2 text-xs text-gray-500">{description}</p>
      )}
    </Card>
  );
}