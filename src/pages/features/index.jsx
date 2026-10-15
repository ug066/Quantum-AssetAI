import Link from 'next/link'
import Seo from '../../components/Seo.jsx'
import Button from '../../components/Button.jsx'
import { RiskMockup } from '../../components/Mockups.jsx'
import {
  ChartLine,
  TrendingUp,
  Eye,
  Shield,
  Database,
  ListCheck,
  Check,
} from '../../components/Icons.jsx'

const FEATURE_GROUPS = [
  {
    icon: Eye,
    alt: false,
    title: 'Pattern Recognition',
    paragraphs: [
      'Pattern recognition is one of the most practical uses of AI in trading. AI can scan large amounts of price data and pick out repeating shapes and structures that might signal a possible market setup.',
      'Instead of manually studying every chart, you get a head start. The tools point out patterns worth a closer look, so you can spend your time deciding whether they matter.',
    ],
    bullets: ['Spot possible chart patterns', 'Review setups faster', 'Use patterns as a starting point'],
  },
  {
    icon: Shield,
    alt: true,
    title: 'Risk Management',
    paragraphs: [
      'Good trading is as much about protecting your capital as it is about growing it. Quantum Asset Ai helps you consider potential risk before you commit, so your decisions are grounded in the full picture.',
      'By bringing risk into the conversation early, the platform helps you think about the downside, not just the upside.',
    ],
    bullets: ['Consider risk before acting', 'Understand possible downside', 'Trade with more confidence'],
  },
  {
    icon: ChartLine,
    alt: false,
    title: 'AI Stock Analysis',
    paragraphs: [
      'AI assisted analysis can help you review stock and market information in one place. Instead of jumping between sources, you get a clearer, organised view of the data that matters.',
      'The goal is simple: less time hunting for information, and more time understanding it.',
    ],
    bullets: ['Review stocks efficiently', 'Bring data together', 'Clear, organised summaries'],
  },
  {
    icon: TrendingUp,
    alt: true,
    title: 'AI Trend Projection',
    paragraphs: [
      'Trend tools help you understand the possible direction of a market based on recent price behaviour. Projections are informational, never guaranteed, and always worth combining with your own research.',
      'Think of it as a compass, not a crystal ball. It points out possible directions, but the journey is still yours to plan.',
    ],
    bullets: ['Understand market direction', 'Spot momentum shifts', 'Informational, not guaranteed'],
  },
  {
    icon: Database,
    alt: false,
    title: 'Market Insights',
    paragraphs: [
      'Market insights bring together what\'s happening across markets into clear, digestible summaries. Rather than reading through endless headlines, you get the key points in one place.',
      'This helps you see the bigger picture and understand how different markets are moving, without the noise.',
    ],
    bullets: ['See the bigger picture', 'Track market themes', 'Stay informed without the noise'],
  },
  {
    icon: ListCheck,
    alt: true,
    title: 'Trading Research Tools',
    paragraphs: [
      'Research tools help you organise your analysis in one place. Keep notes, review watchlists and build a clearer picture of the markets that matter to you.',
      'Good research is the foundation of every considered decision. These tools are here to make that research easier.',
    ],
    bullets: ['Organise your research', 'Keep everything in one place', 'Review at your own pace'],
  },
]

export default function Features() {
  return (
    <>
      <Seo
        title="Quantum Asset Ai Features | Research Tools For Traders"
        description="See the Quantum Asset Ai features that make market research easier, from pattern recognition to risk alerts. Explore them now."
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-grid">
            <div className="page-hero-content">
              <p className="breadcrumb">
                <Link href="/">Home</Link> / Features
              </p>
              <h1>AI Trading Features</h1>
              <p className="lead">
                A focused set of tools built around patterns, trends, risk and
                clear analysis. Here's what each one does, and how it can help
                you research markets.
              </p>
              <div className="hero-actions" style={{ marginTop: 28 }}>
                <Button to="/register/" icon>Get Started</Button>
                <Button to="/how-it-works/" variant="outline-light">See How It Works</Button>
              </div>
            </div>
            <div className="page-hero-media">
              <RiskMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Feature groups */}
      {FEATURE_GROUPS.map((g, i) => (
        <section className={`section${i % 2 === 1 ? ' bg-light' : ''}`} key={g.title}>
          <div className="container">
            <div className={`split${i % 2 === 1 ? ' split-reverse' : ''}`}>
              <div className="split-text">
                <h2>{g.title}</h2>
                {g.paragraphs.map((p) => (
                  <p className="lead" key={p.slice(0, 24)}>{p}</p>
                ))}
                <h4 style={{ marginTop: 24 }}>Why It Helps</h4>
                <ul className="feature-bullets" style={{ marginTop: 10 }}>
                  {g.bullets.map((b) => (
                    <li key={b}><Check /> {b}</li>
                  ))}
                </ul>
              </div>
              <div className="split-media">
                <div className="media-frame">
                  <div className="float-chip">
                    <span>Status</span>
                    <span className="float-value">Ready To Review</span>
                  </div>
                  <div className="mock-dashboard">
                    <div className="mock-topbar">
                      <span className="mock-dot" />
                      <span className="mock-dot" />
                      <span className="mock-dot blue" />
                      <span className="mock-title">{g.title}</span>
                    </div>
                    <div className="mock-body">
                      <div className="mock-list">
                        {g.bullets.map((b, bi) => (
                          <div className="mock-list-row" key={b}>
                            <span>{b}</span>
                            <span style={{ color: '#7aa8e8' }}>Found</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Ready To Try These Tools?</h2>
            <p>
              See how Quantum Asset Ai brings patterns, trends and risk
              together into one clear, organised view.
            </p>
            <div className="cta-actions">
              <Button to="/register/" icon>Get Started</Button>
              <Button to="/how-it-works/" variant="outline-light">See How It Works</Button>
            </div>
            <p className="fine-print">
              Trading involves risk. Read our{' '}
              <Link href="/risk-disclaimer/">Risk Disclaimer</Link> before you
              start.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
