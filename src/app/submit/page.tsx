'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card, Input, Select, Textarea } from '@/components/ui';
import { useApp } from '@/lib/AppContext';
import { regions, regionLabels, culturalTagOptions, mediumOptions, generateId } from '@/lib/mock-data';
import { Region, AIAnalysis } from '@/lib/types';

function mockAIAnalysis(artworkId: string): AIAnalysis {
  const scores = {
    culturalSensitivity: Math.floor(Math.random() * 40) + 60,
    impactPrediction: Math.floor(Math.random() * 40) + 55,
    styleCompatibility: Math.floor(Math.random() * 35) + 60,
  };

  const keywordPool = [
    ['community', 'unity', 'diversity', 'heritage', 'culture'],
    ['nature', 'sustainability', 'future', 'growth', 'renewal'],
    ['indigenous', 'traditional', 'modern', 'urban', 'abstract'],
  ];
  
  const keywords = keywordPool[Math.floor(Math.random() * keywordPool.length)].slice(0, 4);
  const passed = scores.culturalSensitivity >= 65 && scores.impactPrediction >= 60;

  const explanations = passed
    ? [
        'This artwork demonstrates strong cultural relevance and community appeal. The design is well-suited for public display and should resonate positively with diverse audiences.',
        'A thoughtful piece that balances artistic expression with community values. The cultural elements are respectfully represented.',
        'Strong submission with excellent potential for positive community impact. The artistic vision aligns well with public space guidelines.',
      ]
    : [
        'The current design may benefit from additional community consultation. Consider refining the cultural representation to ensure broader appeal.',
        'While artistically strong, some elements may need adjustment to meet cultural sensitivity guidelines. We recommend revisions.',
        'The artwork shows promise but requires modifications to fully align with community standards. Please revise and resubmit.',
      ];

  return {
    id: generateId('analysis'),
    artworkId,
    culturalSensitivityScore: scores.culturalSensitivity,
    impactPredictionScore: scores.impactPrediction,
    styleCompatibilityScore: scores.styleCompatibility,
    keywords,
    passed,
    explanation: explanations[Math.floor(Math.random() * explanations.length)],
    analyzedAt: new Date(),
  };
}

export default function SubmitPage() {
  const router = useRouter();
  const { addArtwork, addAnalysis } = useApp();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    artistName: '',
    email: '',
    portfolioLink: '',
    bio: '',
    title: '',
    description: '',
    region: 'metro' as Region,
    locationNotes: '',
    culturalTags: [] as string[],
    medium: '',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      culturalTags: prev.culturalTags.includes(tag)
        ? prev.culturalTags.filter(t => t !== tag)
        : [...prev.culturalTags, tag],
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.artistName.trim()) newErrors.artistName = 'Artist name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.title.trim()) newErrors.title = 'Artwork title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.region) newErrors.region = 'Please select a region';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);

    try {
      const artwork = addArtwork({
        artistId: generateId('artist'),
        artistName: formData.artistName,
        title: formData.title,
        description: formData.description,
        imageData: imagePreview || undefined,
        region: formData.region,
        locationNotes: formData.locationNotes || undefined,
        culturalTags: formData.culturalTags.length > 0 ? formData.culturalTags : undefined,
        medium: formData.medium || undefined,
      });

      const analysis = mockAIAnalysis(artwork.id);
      addAnalysis(analysis);

      if (analysis.passed) {
        router.push(`/dashboard/artist?submitted=${artwork.id}`);
      } else {
        router.push(`/dashboard/artist?revision=${artwork.id}`);
      }
    } catch (error) {
      console.error('Submission error:', error);
      setErrors({ submit: 'Failed to submit artwork. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-4">Submit Your Artwork</h1>
          <p className="text-gray-600">
            Share your vision for transforming urban barriers into community art.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Artist Information</h2>
            <div className="space-y-4">
              <Input
                label="Artist Name"
                name="artistName"
                value={formData.artistName}
                onChange={e => setFormData(prev => ({ ...prev, artistName: e.target.value }))}
                error={errors.artistName}
                placeholder="Your full name"
                required
              />
              <Input
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                error={errors.email}
                placeholder="your@email.com"
                required
              />
              <Input
                label="Portfolio Link"
                name="portfolioLink"
                type="url"
                value={formData.portfolioLink}
                onChange={e => setFormData(prev => ({ ...prev, portfolioLink: e.target.value }))}
                placeholder="https://yourportfolio.com"
              />
              <Textarea
                label="Artist Statement"
                name="bio"
                value={formData.bio}
                onChange={e => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                placeholder="Tell us about yourself and your artistic vision..."
                rows={3}
              />
            </div>
          </Card>

          <Card className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Artwork Details</h2>
            <div className="space-y-4">
              <Input
                label="Artwork Title"
                name="title"
                value={formData.title}
                onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                error={errors.title}
                placeholder="Give your artwork a title"
                required
              />
              <Textarea
                label="Description"
                name="description"
                value={formData.description}
                onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                error={errors.description}
                placeholder="Describe your artwork, its meaning, and the story behind it..."
                rows={4}
                required
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Artwork Image
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-purple-400 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    id="artwork-upload"
                  />
                  <label htmlFor="artwork-upload" className="cursor-pointer">
                    {imagePreview ? (
                      <div className="relative">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="max-h-48 mx-auto rounded-lg"
                        />
                        <p className="mt-2 text-sm text-purple-600">Click to change</p>
                      </div>
                    ) : (
                      <>
                        <span className="text-4xl">🖼️</span>
                        <p className="mt-2 text-gray-600">Click to upload your artwork</p>
                        <p className="text-xs text-gray-400">PNG, JPG up to 10MB</p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <Select
                label="Preferred Region"
                name="region"
                value={formData.region}
                onChange={e => setFormData(prev => ({ ...prev, region: e.target.value as Region }))}
                error={errors.region}
                options={regions.map(r => ({ value: r, label: regionLabels[r] }))}
                required
              />
              
              <Input
                label="Location Notes"
                name="locationNotes"
                value={formData.locationNotes}
                onChange={e => setFormData(prev => ({ ...prev, locationNotes: e.target.value }))}
                placeholder="Specific wall or location preferences..."
              />
            </div>
          </Card>

          <Card className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Tags & Medium</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cultural Tags (optional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {culturalTagOptions.map(tag => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1 rounded-full text-sm transition-colors ${
                        formData.culturalTags.includes(tag)
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <Select
                label="Medium/Technique"
                name="medium"
                value={formData.medium}
                onChange={e => setFormData(prev => ({ ...prev, medium: e.target.value }))}
                options={[{ value: '', label: 'Select a medium' }, ...mediumOptions.map(m => ({ value: m, label: m }))]}
              />
            </div>
          </Card>

          {errors.submit && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
              {errors.submit}
            </div>
          )}

          <Button type="submit" size="lg" className="w-full" isLoading={isSubmitting}>
            Submit Artwork for Review
          </Button>
        </form>
      </div>
    </div>
  );
}