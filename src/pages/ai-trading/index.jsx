import Link from 'next/link'
import Seo from '../../components/Seo.jsx'
import Button from '../../components/Button.jsx'
import { HeroMockup, InsightMockup } from '../../components/Mockups.jsx'
import {
  ChartLine,
  TrendingUp,
  Eye,
  Shield,
  Database,
  ListCheck,
  Clock,
  Check,
  Layers,
} from '../../components/Icons.jsx'

const HOW_STEPS = [
  { title: '1. Collect Market Data', text: 'AI pulls together price history, market movements and other relevant information into one place.' },
  { title: '2. Analyse For Patterns And Trends', text: 'The AI scans the data for repeating patterns, momentum shifts and possible signals.' },
  { title: '3. Present Clear Insights', text: 'You get plain language summaries and signals to review, so you can decide what to do next.' },
]

const BENEFITS = [
  { icon: Clock, alt: false, title: 'Faster Research', text: 'Work through far more market information in a fraction of the time it takes by hand.' },
  { icon: Eye, alt: true, title: 'Pattern Detection', text: 'Notice possible patterns and setups that are easy to miss during manual review.' },
  { icon: TrendingUp, alt: false, title: 'Trend Awareness', text: 'Understand the general direction of a market with clear, easy to read signals.' },
  { icon: Shield, alt: true, title: 'Risk Focus', text: 'Bring potential risk into the conversation early, before you make a decision.' },
  { icon: Database, alt: false, title: 'Organised Information', text: 'Keep your research in one clear, structured place instead of scattered across tabs.' },
  { icon: ListCheck, alt: true, title: 'Consistent Process', text: 'Follow a repeatable process instead of reacting to market noise.' },
]

const TOOLS = [
  {
    icon: ChartLine,
    alt: false,
    title: 'AI Stock Analysis',
    text: 'Review stock and market information in one place. AI brings the data together and presents it in a clear, organised way, so you spend less time hunting and more time understanding.',
    bullets: ['Review stocks efficiently', 'Bring data together', 'Clear, organised summaries'],
  },
  {
    icon: Eye,
    alt: true,
    title: 'Pattern Recognition',
    text: 'AI scans price data for repeating shapes and structures that may signal a possible market setup. It helps you notice patterns you might otherwise miss, so you can decide whether they\'re worth acting on.',
    bullets: ['Spot possible chart patterns', 'Review setups faster', 'Use patterns as a starting point'],
  },
  {
    icon: TrendingUp,
    alt: false,
    title: 'Trend Projection',
    text: 'Trend tools help you understand the possible direction of a market based on recent price behaviour. Projections are informational, never guaranteed, and always worth combining with your own research.',
    bullets: ['Understand market direction', 'Spot momentum shifts', 'Informational, not guaranteed'],
  },
  {
    icon: Shield,
    alt: true,
    title: 'Risk Management',
    text: 'Good trading is as much about managing downside as chasing upside. Quantum Asset Ai helps you consider potential risk before you commit, so your decisions are grounded in the full picture.',
    bullets: ['Consider risk before acting', 'Understand possible downside', 'Trade with more confidence'],
  },
]

const LIMITS = [
  { icon: AlertLimit, alt: false, title: 'AI Can\'t Predict The Future', text: 'No tool can tell you with certainty what a market will do next. Projections are estimates, not guarantees.' },
  { icon: Layers, alt: true, title: 'Markets Are Unpredictable', text: 'Unexpected events can move markets in ways no model can anticipate. Risk is always present.' },
  { icon: Eye, alt: false, title: 'AI Insights Can Be Wrong', text: 'Signals and patterns are possibilities, not facts. Always check them against your own research.' },
]

function AlertLimit(props) {
  return <Shield {...props} />
}

export default function AiTrading() {
  return (
    <>
      <Seo
        title="What Is AI Trading? | Quantum Asset Ai Explained"
        description="Learn what AI trading really means and how Quantum Asset Ai supports your research. Read the simple guide and get started."
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-grid">
            <div className="page-hero-content">
              <p className="breadcrumb">
                <Link href="/">Home</Link> / AI Trading
              </p>
              <h1>AI Trading</h1>
              <p className="lead">
                AI trading uses technology to help you research markets faster,
                spot possible patterns, and make more informed decisions.
                Here's how it works, what it can do, and where its limits are.
              </p>
              <div className="hero-actions" style={{ marginTop: 28 }}>
                <Button to="/features/" icon>Explore Features</Button>
                <Button to="/how-it-works/" variant="outline-light">See How It Works</Button>
              </div>
            </div>
            <div className="page-hero-media">
              <HeroMockup />
            </div>
          </div>
        </div>
      </section>

      {/* The Basics */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split-text">
              <h2>What Is AI Trading?</h2>
              <p className="lead">
                AI trading means using artificial intelligence to help with
                market research and analysis. Instead of a person manually
                reviewing every chart, AI can process large amounts of market
                information quickly and highlight the parts that might matter.
              </p>
              <p className="lead">
                AI tools can assist with pattern recognition, trend analysis
                and organising data. They can process far more information than
                a person realistically could, and they can surface it in a way
                that's easier to act on.
              </p>
              <p className="lead">
                But AI can't see the future. Markets are unpredictable, and no
                tool can guarantee an outcome. AI provides information and
                analysis. The decision, and the risk, always sit with you.
              </p>
            </div>
            <div className="split-media">
              <div className="media-frame">
                <InsightMockup />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="section bg-light">
        <div className="container">
          <div className="center">
            <h2>How AI Trading Works</h2>
            <p className="lead">
              Most AI trading tools follow the same three stage process.
            </p>
          </div>
          <div className="grid-3 mt-5">
            {HOW_STEPS.map((s) => (
              <div className="card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Benefits */}
      <section className="section bg-dark">
        <div className="container">
          <div className="center">
            <h2>AI Trading Benefits</h2>
            <p className="lead">
              AI trading tools don't replace your judgement. They help you do
              your best thinking, faster.
            </p>
          </div>
          <div className="grid-3 mt-5">
            {BENEFITS.map((b) => (
              <div className="card" key={b.title}>
                <span className={`icon-chip${b.alt ? ' alt' : ''}`}>
                  <b.icon />
                </span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="section">
        <div className="container">
          <div className="center">
            <h2>AI Trading Features</h2>
            <p className="lead">
              A focused set of tools built around patterns, trends, risk and
              clear analysis.
            </p>
          </div>
          <div className="grid-2 mt-5">
            {TOOLS.map((t) => (
              <div className="card" key={t.title}>
                <span className={`icon-chip${t.alt ? ' alt' : ''}`}>
                  <t.icon />
                </span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <ul className="feature-bullets">
                  {t.bullets.map((b) => (
                    <li key={b}><Check /> {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Honest Truth */}
      <section className="section bg-light">
        <div className="container">
          <div className="split">
            <div className="split-text">
              <h2>AI Trading Limitations</h2>
              <p className="lead">
                AI trading tools are useful, but they are not magic. It's worth
                being clear about what they can't do.
              </p>
            </div>
            <div className="split-media" style={{ flex: 2 }}>
              <div className="grid-3 mt-0" style={{ gap: 20 }}>
                {LIMITS.map((l) => (
                  <div className="card" key={l.title}>
                    <span className={`icon-chip${l.alt ? ' alt' : ''}`}>
                      <l.icon />
                    </span>
                    <h3>{l.title}</h3>
                    <p>{l.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Suits you / not */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div className="card">
              <h3>It Might Suit You If</h3>
              <ul className="feature-bullets">
                <li><Check /> You like doing your own research before you act</li>
                <li><Check /> You want a faster way to review market information</li>
                <li><Check /> You value organised, plain language insights</li>
                <li><Check /> You understand that risk is part of trading</li>
              </ul>
            </div>
            <div className="card">
              <h3>It Might Not Suit You If</h3>
              <ul className="feature-bullets">
                <li><Check /> You expect guaranteed returns</li>
                <li><Check /> You want a tool that trades automatically for you</li>
                <li><Check /> You are not comfortable with any risk</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-light">
        <div className="container">
          <div className="cta-band">
            <h2>Ready To Explore AI Trading?</h2>
            <p>
              Discover practical AI powered tools for market analysis and
              trading research.
            </p>
            <div className="cta-actions">
              <Button to="/register/" icon>Get Started</Button>
              <Button to="/quantum-asset-ai-review/" variant="outline-light">Read The Quantum Asset Ai Review</Button>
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
