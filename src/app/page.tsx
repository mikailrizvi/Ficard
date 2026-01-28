import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-gray-900 to-gray-950 opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-500/20 via-transparent to-transparent" />

        {/* Nav */}
        <nav className="relative z-10 flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="text-xl font-bold text-white">Ficard</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-gray-300 hover:text-white transition-colors">
              Log in
            </Link>
            <Link href="/signup" className="btn btn-primary btn-sm">
              Get Started
            </Link>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/20 text-primary-300 text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
              AI-Powered Learning
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Break into Finance
              <br />
              <span className="gradient-text-gold">Faster than Ever</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Master Quant, Investment Banking, and Consulting with structured career tracks
              and AI-powered flashcards using proven spaced repetition.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/signup" className="btn btn-primary btn-lg">
                Start Learning Free
              </Link>
              <Link href="/tracks" className="btn btn-secondary btn-lg backdrop-blur-sm bg-white/10 border-white/20 text-white hover:bg-white/20">
                Explore Tracks
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12 pt-8 border-t border-white/10">
              <div>
                <div className="text-3xl font-bold text-white">5,000+</div>
                <div className="text-gray-400">Active Learners</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">2,500+</div>
                <div className="text-gray-400">Flashcards</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">85%</div>
                <div className="text-gray-400">Retention Rate</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to
              <span className="gradient-text"> Land Your Dream Role</span>
            </h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              A complete learning platform designed specifically for breaking into competitive finance roles.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card p-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center text-3xl mb-6">
                📚
              </div>
              <h3 className="text-xl font-bold mb-3">Career Tracks</h3>
              <p className="text-muted">
                Structured curricula for Quant, IB, and Consulting. Progress through blocks from basics to advanced topics.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card p-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 flex items-center justify-center text-3xl mb-6">
                🧠
              </div>
              <h3 className="text-xl font-bold mb-3">SM-2 Spaced Repetition</h3>
              <p className="text-muted">
                Our algorithm optimizes review intervals based on your performance, ensuring long-term retention.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card p-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-600/20 flex items-center justify-center text-3xl mb-6">
                ✨
              </div>
              <h3 className="text-xl font-bold mb-3">AI-Powered Tutor</h3>
              <p className="text-muted">
                Lessons are enhanced by AI for personalized explanations. Generate flashcards automatically from any content.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tracks Preview */}
      <section className="py-24 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Path</h2>
            <p className="text-xl text-muted">Three comprehensive tracks tailored to top finance careers.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Quantitative Finance',
                icon: '📊',
                color: '#8b5cf6',
                topics: ['SQL', 'Probability', 'Stochastic Calculus', "Girsanov's Theorem"]
              },
              {
                title: 'Investment Banking',
                icon: '💼',
                color: '#06b6d4',
                topics: ['Accounting', 'Valuation', 'Financial Modeling', 'LBO Analysis']
              },
              {
                title: 'Consulting',
                icon: '🎯',
                color: '#f97316',
                topics: ['Case Frameworks', 'Market Sizing', 'Profitability']
              },
            ].map((track) => (
              <div
                key={track.title}
                className="card p-6 track-card"
                style={{ '--track-color': track.color } as React.CSSProperties}
              >
                <div className="text-4xl mb-4">{track.icon}</div>
                <h3 className="text-xl font-bold mb-3">{track.title}</h3>
                <ul className="space-y-2 text-sm text-muted">
                  {track.topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: track.color }} />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Accelerate Your Finance Career?
          </h2>
          <p className="text-xl text-muted mb-8">
            Join thousands of learners preparing for their dream roles in finance.
          </p>
          <Link href="/signup" className="btn btn-primary btn-lg">
            Get Started — It&apos;s Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-subtle py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="font-bold">Ficard</span>
          </div>
          <p className="text-sm text-muted">
            © 2025 Ficard. Accelerate your finance career.
          </p>
        </div>
      </footer>
    </div>
  );
}
