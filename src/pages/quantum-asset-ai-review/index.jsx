import { useState } from 'react'
import Link from 'next/link'
import Seo from '../../components/Seo.jsx'
import Button from '../../components/Button.jsx'
import { HeroMockup } from '../../components/Mockups.jsx'
import {
  Eye,
  Shield,
  ChartLine,
  TrendingUp,
  ListCheck,
  Check,
  ChevronDown,
  AlertTriangle,
} from '../../components/Icons.jsx'

const KEY_FEATURES = [
  { icon: Eye, alt: false, title: 'Pattern Recognition', text: 'Scans price data for repeating shapes and structures that may signal a possible market setup.' },
  { icon: Shield, alt: true, title: 'Risk Management', text: 'Helps you consider potential risk before you commit, so your decisions are grounded in the full picture.' },
  { icon: ChartLine, alt: false, title: 'AI Stock Analysis', text: 'Brings stock and market information together into a clear, organised view of the data that matters.' },
  { icon: TrendingUp, alt: true, title: 'AI Trend Projection', text: 'Helps you understand the possible direction of a market based on recent price behaviour.' },
  { icon: ListCheck, alt: false, title: 'Plain Language', text: 'Clear summaries that explain what the data is telling you, without walls of jargon.' },
  { icon: Eye, alt: true, title: 'Pattern And Trend Tools', text: 'Spot possible setups and momentum shifts that are easy to miss by hand.' },
]

const BENEFITS = [
  { icon: ListCheck, alt: false, title: 'Plain Language', text: 'Clear summaries that explain what the data is telling you, without walls of jargon.' },
  { icon: Eye, alt: true, title: 'Pattern And Trend Tools', text: 'Spot possible setups and momentum shifts that are easy to miss by hand.' },
  { icon: Shield, alt: false, title: 'Risk Awareness', text: 'Risk is brought into the conversation early, before you make a decision.' },
]

const PROS = [
  'Clear, plain language insights',
  'Pattern and trend recognition tools',
  'Risk awareness built in',
  'Works on most devices',
  'Organised research in one place',
]

const CONS = [
  'No guaranteed returns',
  'You make every decision yourself',
  'Trading always involves risk',
  'AI insights can be wrong',
]

const REVIEW_FAQS = [
  {
    q: 'Is Quantum Asset Ai Legit?',
    a: 'Quantum Asset Ai is a provider of informational tools for market research and analysis. It is not a broker and it does not hold or trade your money on your behalf. As with any financial tool, it is worth doing your own research and reading the risk disclaimer before you start.',
  },
  {
    q: 'What Does Quantum Asset Ai Do?',
    a: 'Quantum Asset Ai is an AI assisted platform designed to help you research and understand financial markets. It brings market information together, highlights possible patterns and trends, and presents everything in plain, clear language.',
  },
  {
    q: 'Does Quantum Asset Ai Guarantee Profits?',
    a: 'No. Quantum Asset Ai does not guarantee profits or promise any specific financial outcome. The platform provides information and analysis to support your own research. Trading always involves risk, and past performance does not guarantee future results.',
  },
  {
    q: 'Do I Need Experience To Use Quantum Asset Ai?',
    a: 'No. Quantum Asset Ai is designed to present market information in plain, clear language, so you do not need a finance background to get value from it. It is still important to understand the basics of trading and risk before you commit real money.',
  },
]

function FaqItem({ q, a, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="faq-item">
      <button
        className="faq-question"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {q}
        <ChevronDown style={open ? { transform: 'rotate(180deg)' } : undefined} />
      </button>
      {open && <div className="faq-answer"><p>{a}</p></div>}
    </div>
  )
}

export default function Review() {
  return (
    <>
      <Seo
        title="Quantum Asset Ai Review | An Honest Look For Traders"
        description="Read an honest Quantum Asset Ai review. See what it does, who it is for and what to consider before you sign up today."
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-grid">
            <div className="page-hero-content">
              <p className="breadcrumb">
                <Link href="/">Home</Link> / Review
              </p>
              <h1>Quantum Asset Ai Review</h1>
              <p className="lead">
                A straightforward look at Quantum Asset Ai. What the platform
                does, how it works, who it's for, and the things worth thinking
                about before you start.
              </p>
              <p className="hero-note">This is an informational review, not personal financial advice.</p>
            </div>
            <div className="page-hero-media">
              <HeroMockup />
            </div>
          </div>
        </div>
      </section>

      {/* The Overview */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split-text">
              <h2>What Is Quantum Asset Ai?</h2>
              <p className="lead">
                Quantum Asset Ai is an AI assisted platform designed to help
                you research and understand financial markets. It brings market
                information together, highlights possible patterns and trends,
                and presents everything in plain, clear language.
              </p>
              <p className="lead">
                It is not a broker, and it does not trade your money on your
                behalf. It is a research and analysis tool. Your decisions, and
                the risk that comes with them, stay with you.
              </p>
            </div>
            <div className="split-media">
              <div className="media-frame">
                <HeroMockup />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Flow */}
      <section className="section bg-light">
        <div className="container">
          <div className="split split-reverse">
            <div className="split-text">
              <h2>How Quantum Asset Ai Works</h2>
              <p className="lead">
                The platform follows a simple flow. It gathers market data,
                runs AI analysis on it, surfaces trading insights in plain
                language, and then leaves the final decision to you.
              </p>
              <p className="lead">
                In short: information in, clarity out, and you stay in charge
                the whole way.
              </p>
              <div className="mt-4">
                <Button to="/how-it-works/">See The Full Process</Button>
              </div>
            </div>
            <div className="split-media">
              <div className="card" style={{ width: '100%', maxWidth: 420 }}>
                <ul className="checklist" style={{ marginTop: 0 }}>
                  <li><Check /> <strong>Market Data</strong> is gathered and organised</li>
                  <li><Check /> <strong>AI Analysis</strong> scans for patterns and trends</li>
                  <li><Check /> <strong>Trading Insights</strong> are presented clearly</li>
                  <li><Check /> <strong>Your Decision</strong> stays with you</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Tools */}
      <section className="section">
        <div className="container">
          <div className="center">
            <h2>Key Features</h2>
          </div>
          <div className="grid-2 mt-5">
            {KEY_FEATURES.map((f) => (
              <div className="card card-feature" key={f.title}>
                <span className={`icon-chip${f.alt ? ' alt' : ''}`}>
                  <f.icon />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
          <div className="center mt-5">
            <Button to="/features/" variant="outline-dark">Explore Features In Detail</Button>
          </div>
        </div>
      </section>

      {/* The Audience */}
      <section className="section bg-light">
        <div className="container">
          <div className="split">
            <div className="split-text">
              <h2>Who Is Quantum Asset Ai For?</h2>
              <p className="lead">
                Quantum Asset Ai is built for people who want a clearer, more
                organised way to research markets. It can suit a wide range of
                investors.
              </p>
              <ul className="checklist">
                <li><Check /> <strong>Beginners</strong> who are still learning how markets work</li>
                <li><Check /> <strong>Experienced traders</strong> who want to speed up their research</li>
                <li><Check /> <strong>Investors</strong> who prefer to understand why a market might move before they act</li>
              </ul>
            </div>
            <div className="split-media">
              <div className="media-frame">
                <div className="float-chip">
                  <span>Built For</span>
                  <span className="float-value">Every Trader</span>
                </div>
                <HeroMockup />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section">
        <div className="container">
          <div className="center">
            <h2>Benefits</h2>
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

      {/* Things To Consider */}
      <section className="section bg-light">
        <div className="container">
          <div className="split split-reverse">
            <div className="split-text">
              <h2>Things To Consider</h2>
              <p className="lead">
                Before you get started, it's worth keeping a few things in
                mind.
              </p>
              <ul className="checklist">
                <li><Check /> <strong>AI insights are possibilities, not certainties.</strong> Signals and patterns can be wrong.</li>
                <li><Check /> <strong>Markets are unpredictable.</strong> Unexpected events can move prices in ways no model can anticipate.</li>
                <li><Check /> <strong>You stay responsible.</strong> The platform provides information. You make every decision.</li>
                <li><Check /> <strong>No tool can guarantee returns.</strong> Anyone who promises otherwise should be treated with caution.</li>
              </ul>
            </div>
            <div className="split-media">
              <div className="card" style={{ width: '100%', maxWidth: 420 }}>
                <h3><AlertTriangle style={{ width: 22, height: 22, color: '#f0a33a', verticalAlign: '-4px' }} /> A Balanced Note</h3>
                <p>
                  Realistic expectations matter more than clever tools. The
                  platform helps you think. The outcome still depends on the
                  market, and on you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Trading And Risk */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split-text">
              <h2>AI Trading And Risk</h2>
              <p className="lead">
                AI can help you work with information faster, but it can't
                remove the risk that comes with trading. Markets move on events
                no model can predict, and the value of any investment can fall.
              </p>
              <p className="lead">
                AI is a support tool. It should inform your decisions, not make
                them for you. The more you treat it that way, the more useful
                it becomes.
              </p>
            </div>
            <div className="split-media">
              <div className="media-frame">
                <div className="float-chip">
                  <span>Rule Number One</span>
                  <span className="float-value">Risk Comes First</span>
                </div>
                <HeroMockup />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* At A Glance */}
      <section className="section bg-light">
        <div className="container">
          <div className="center">
            <h2>Pros And Considerations</h2>
          </div>
          <div className="pros-cons">
            <div className="card good">
              <h3><Check /> Pros</h3>
              <ul className="feature-bullets">
                {PROS.map((p) => (
                  <li key={p}><Check /> {p}</li>
                ))}
              </ul>
            </div>
            <div className="card careful">
              <h3><AlertTriangle /> Considerations</h3>
              <ul className="feature-bullets">
                {CONS.map((c) => (
                  <li key={c}><Check /> {c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="section">
        <div className="container">
          <div className="center">
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {REVIEW_FAQS.map((f, i) => (
              <FaqItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-light">
        <div className="container">
          <div className="cta-band">
            <h2>Ready To See It For Yourself?</h2>
            <p>
              Explore the platform and decide whether Quantum Asset Ai is a
              good fit for the way you like to research markets.
            </p>
            <div className="cta-actions">
              <Button to="/register/" icon>Get Started</Button>
              <Button to="/features/" variant="outline-light">Explore Features</Button>
            </div>
            <p className="fine-print">
              Trading involves risk. The value of investments can go down as
              well as up and you could lose the money you put in. Read our{' '}
              <Link href="/risk-disclaimer/">Risk Disclaimer</Link> before you
              start.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
