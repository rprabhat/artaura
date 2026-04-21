import Link from 'next/link';
import { Button, Card } from '@/components/ui';
import { mockImpactStats } from '@/lib/mock-data';

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="hero-gradient py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Transform Barriers into{' '}
              <span className="gradient-text">Community Bridges</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Artaura connects talented artists with urban spaces, turning construction site barriers 
              into vibrant canvases that celebrate culture, build community, and beautify our cities.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/submit">
                <Button size="lg">Submit Your Art</Button>
              </Link>
              <Link href="/gallery">
                <Button size="lg" variant="outline">View Gallery</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">{mockImpactStats.barriersTransformed}+</div>
              <div className="text-gray-600">Barriers Transformed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-500 mb-2">{mockImpactStats.culturalConnections}+</div>
              <div className="text-gray-600">Cultural Connections</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">{mockImpactStats.artistsSupported}+</div>
              <div className="text-gray-600">Artists Supported</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-500 mb-2">{mockImpactStats.communityEngagement}%</div>
              <div className="text-gray-600">Community Engagement</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Artists Submit</h3>
              <p className="text-gray-600">
                Artists submit their mural designs with artist statements and cultural context. Share your vision for transforming urban spaces.
              </p>
            </Card>
            <Card className="text-center">
              <div className="w-14 h-14 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Analysis</h3>
              <p className="text-gray-600">
                Our AI evaluates cultural sensitivity, impact potential, and style compatibility to ensure every piece resonates with the community.
              </p>
            </Card>
            <Card className="text-center">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏛️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Council Approval</h3>
              <p className="text-gray-600">
                Local councils review recommendations and approve installations, ensuring public art meets community standards.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Join Our Community</h2>
          <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
            Whether you&apos;re an artist looking to showcase your work, a council member approving public art, 
            or a community member who wants to see beautiful murals in your neighborhood.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/submit">
              <Button variant="secondary">For Artists</Button>
            </Link>
            <Link href="/dashboard/council">
              <Button variant="outline">Council Portal</Button>
            </Link>
            <Link href="/gallery">
              <Button variant="ghost">For Community</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}