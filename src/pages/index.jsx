import { useState } from 'react'
import Link from 'next/link'
import Seo from '../components/Seo.jsx'
import Button from '../components/Button.jsx'
import { InsightMockup, RiskMockup } from '../components/Mockups.jsx'
import RegisterForm from '../components/RegisterForm.jsx'
import {
  ChartLine,
  TrendingUp,
  Eye,
  Shield,
  Database,
  ListCheck,
  Search,
  Check,
  ChevronDown,
  Layers,
  Clock,
} from '../components/Icons.jsx'

/* Content follows the Trader AI page flow, adapted for a global brand. */

const FEATURES = [
  { icon: ChartLine, alt: false, title: 'Market Analysis', text: 'Bring market information together so you can see the bigger picture without digging through endless charts.' },
  { icon: Eye, alt: true, title: 'Pattern Recognition', text: 'Spot possible patterns and setups that are easy to miss when you review markets by hand.' },
  { icon: TrendingUp, alt: false, title: 'Trend Insights', text: 'Understand the general direction of a market with clear, easy to read signals.' },
  { icon: Shield, alt: true, title: 'Risk Awareness', text: 'See potential risk factors before you act, so your decisions are more considered.' },
  { icon: Database, alt: false, title: 'Trading Research', text: 'Organise your research in one place and spend less time chasing scattered information.' },
  { icon: ListCheck, alt: true, title: 'Clear Information', text: 'Plain language summaries that help you understand what the data is actually telling you.' },
]

const STEPS = [
  { title: 'Explore The Market', text: 'Look through the markets and stocks that interest you, and get comfortable with the layout.' },
  { title: 'Analyse Market Patterns', text: 'Use the platform\'s tools to review price patterns and market structure.' },
  { title: 'Review AI Based Insights', text: 'Read the AI assisted summaries and signals to understand what the data suggests.' },
  { title: 'Consider Risk', text: 'Think about the downside, not just the upside, before you take any action.' },
  { title: 'Make Your Own Decision', text: 'Use everything you\'ve learned to make a choice that suits your own goals.' },
]

const KEY_FEATURES = [
  {
    icon: Shield,
    alt: false,
    title: 'Risk Management',
    text: 'Good trading is as much about managing downside as chasing upside. Quantum Asset Ai helps you consider potential risk before you commit, so your decisions are grounded in the full picture.',
    bullets: ['Consider risk before acting', 'Understand possible downside', 'Trade with more confidence'],
  },
  {
    icon: ChartLine,
    alt: true,
    title: 'AI Stock Analysis',
    text: 'AI assisted analysis can help you review stock and market information in one place. Instead of jumping between sources, you get a clearer, organised view of the data that matters.',
    bullets: ['Review stocks efficiently', 'Bring data together', 'Clear, organised summaries'],
  },
  {
    icon: TrendingUp,
    alt: false,
    title: 'AI Trend Projection',
    text: 'Trend tools help you understand the possible direction of a market based on recent price behaviour. Projections are informational, never guaranteed, and always worth combining with your own research.',
    bullets: ['Understand market direction', 'Spot momentum shifts', 'Informational, not guaranteed'],
  },
]

const BENEFITS = [
  { icon: Search, alt: false, title: 'Faster Market Research', text: 'Cover more ground in less time and focus on the opportunities that look most relevant.' },
  { icon: Eye, alt: true, title: 'Pattern Analysis', text: 'Let AI scan for patterns so you can spend your time thinking, not sorting.' },
  { icon: ListCheck, alt: false, title: 'Better Organisation', text: 'Keep your research in one clear, structured place instead of scattered across tabs.' },
  { icon: Clock, alt: true, title: 'Structured Decisions', text: 'Follow a clearer process instead of reacting to market noise.' },
]

const PROCESS = [
  { icon: Database, title: 'Market Data', text: 'The platform gathers and organises market information.' },
  { icon: Layers, title: 'AI Analysis', text: 'AI reviews the data for patterns, trends and signals.' },
  { icon: Clock, title: 'Trading Insights', text: 'You get clear, plain language insights to review.' },
  { icon: Check, title: 'Your Decision', text: 'You decide what to do, based on your own research and risk.' },
]

const HOME_FAQS = [
  {
    q: 'What Types Of Investors Is Quantum Asset Ai Suitable For?',
    a: 'Quantum Asset Ai is built for people who want a clearer, more organised way to research markets. It can suit beginners who are still learning how markets work, and more experienced traders who want to speed up their research. The tools focus on information and analysis, not automatic trading decisions.',
  },
  {
    q: 'Is Quantum Asset Ai Legit?',
    a: 'Quantum Asset Ai is a provider of informational tools for market research and analysis. It is not a broker and it does not hold or trade your money on your behalf. As with any financial tool, it is worth doing your own research and reading the risk disclaimer before you start. We do not guarantee profits or claim that any specific outcome is certain.',
  },
  {
    q: 'Does AI Trading Work?',
    a: 'AI trading tools can help you work with market information more quickly, but they do not remove risk. AI can assist with pattern recognition, trend analysis and research. What AI cannot do is predict markets with certainty. Financial markets are unpredictable, and any tool should support your own judgement rather than replace it.',
  },
  {
    q: 'Is There An AI Trading App?',
    a: 'Quantum Asset Ai is accessed through a web based platform, which means you can use it from most devices with an internet connection. For the most up to date information on device support and access options, it is best to check the platform directly.',
  },
  {
    q: 'Are AI Trading Apps Legit?',
    a: 'Legitimacy varies from one product to another, so it is always worth checking a platform\'s terms, privacy policy and risk disclaimer before you commit. A reputable AI trading tool should be clear about what it does, honest about risk, and never promise guaranteed returns. Be cautious of any platform that claims you can make money automatically or with no risk.',
  },
  {
    q: 'How Do I Get Started With Quantum Asset Ai?',
    a: 'Start by exploring the platform and the resources on this site. Read through how the tools work, review the features that matter to you, and make sure you understand the risks. When you are ready, get in touch through the register page and our team can point you in the right direction.',
  },
  {
    q: 'Do I Need Experience To Use AI Trading Tools?',
    a: 'No. Quantum Asset Ai is designed to present market information in plain, clear language, so you do not need a finance background to get value from it. It is still important to understand the basics of trading and risk before you commit real money. The tools are here to support your research, not to make decisions for you.',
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

function ProcessTabs() {
  const [active, setActive] = useState(0)
  const stage = PROCESS[active]
  return (
    <div className="tabs" style={{ marginTop: 0 }}>
      <ul className="tab-titles">
        {PROCESS.map((p, i) => (
          <li key={p.title}>
            <button
              className={`tab-title-wrap${active === i ? ' active' : ''}`}
              onClick={() => setActive(i)}
            >
              {p.title}
              
            </button>
          </li>
        ))}
      </ul>
      <div className="tab-panel" style={{ marginTop: 32 }}>
        <div className="tab-card-grid">
          <div className="tab-card">
            <span className="icon-chip"><stage.icon /></span>
            <div className="tab-num">{String(active + 1).padStart(2, '0')}</div>
            <h3>{stage.title}</h3>
            <p>{stage.text}</p>
          </div>
          <div className="tab-card" style={{ justifyContent: 'center' }}>
            <p style={{ fontSize: '1rem' }}>
              {active === 0 && 'Information comes in from many sources and lands in one organised place. You stop jumping between tabs and start seeing the full picture.'}
              {active === 1 && 'The AI works through the organised data, looking for repeating patterns, momentum shifts and possible risk signals worth your attention.'}
              {active === 2 && 'Findings land on your dashboard as short, plain language summaries. Each one tells you what was found and why it matters.'}
              {active === 3 && 'No auto trading and no decisions made for you. You review the insights, weigh the risk and choose what to do next.'}
            </p>
          </div>
          <div className="tab-card" style={{ justifyContent: 'center' }}>
            <ul className="feature-bullets">
              {[
                'No guaranteed outcomes',
                'You stay in control',
                'Support for your research',
              ].map((b) => (
                <li key={b}><Check /> {b}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <Seo
        title="Quantum Asset Ai | AI Trading Analysis Made Simple"
        description="Quantum Asset Ai helps you research markets, spot patterns and track trends with clear AI powered tools. Sign up free today."
      />

      {/* Hero (rig style, solid blue, no animation) */}
      <section className="hero-rig">
        <div className="hero-rig-watermark" aria-hidden="true">QA</div>
        <div className="scanlines-rig" aria-hidden="true" />
        <div className="hero-rig-content">
          <p className="hero-rig-label">Quantum Asset Ai</p>
          <h1>Practical Tools For Clearer Market Decisions</h1>
          <p className="hero-rig-sub">
            AI powered tools designed to help you analyse markets, understand
            trends, and make more informed trading decisions.
          </p>
          <div className="hero-rig-actions">
            <Link href="/register/" className="btn-chamfer btn-chamfer-dark">Get Started</Link>
            <Link href="/ai-trading/" className="btn-chamfer btn-chamfer-light">Explore AI Trading</Link>
          </div>
        </div>
        <div className="hero-rig-ticker">
          <div className="hero-rig-ticker-inner">
            {[0, 1].map((g) => (
              <div className="hero-rig-ticker-group" key={g}>
                <span>Information and analysis, not financial advice</span>
                <span>You stay in control of your decisions</span>
                <span>Clear risk information included</span>
                <span>Markets move fast. Your research should keep up.</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Is */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split-text">
              <h2>What Is Quantum Asset Ai?</h2>
              <p className="lead">
                Quantum Asset Ai is a set of AI assisted tools that help you
                research and understand financial markets. Instead of scrolling
                through endless charts and headlines, the platform organises
                market data, highlights possible patterns, and presents it in
                plain English.
              </p>
              <p className="lead">
                It focuses on three things: bringing market information
                together, spotting possible patterns and trends, and flagging
                risk so you can make more informed choices.
              </p>
              <p className="lead">
                You can use it to review stocks, market trends and price
                movements, depending on the data sources available. The
                platform supports your research. It doesn't make decisions for
                you.
              </p>
              <ul className="checklist">
                <li><Check /> Tools for research, not financial advice</li>
                <li><Check /> You always make the final call</li>
                <li><Check /> Plain language, no walls of jargon</li>
              </ul>
            </div>
            <div className="split-media">
              <div className="media-frame">
                <div className="float-chip">
                  <span>Signal Found</span>
                  <span className="float-value">Uptrend Detected</span>
                </div>
                <InsightMockup />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Getting Started */}
      <section className="section bg-light">
        <div className="container">
          <div className="center">
            <h2>How To Use Quantum Asset Ai To Trade Stocks</h2>
            <p className="lead">
              Five simple steps. The tools support your research, but every
              decision stays with you.
            </p>
          </div>
          <div className="steps">
            {STEPS.map((s, i) => (
              <div className="step" key={s.title}>
                <span className="step-num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="center" style={{ marginTop: '2rem' }}>
            <a href="https://vectorai360.com/" className="btn-chamfer btn-chamfer-dark">
              Join Now
            </a>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="section">
        <div className="container">
          <div className="center">
            <h2>A Focused Set Of Research Tools</h2>
            <p className="lead">
              Built around patterns, trends, risk and clear analysis. Nothing
              more than you need.
            </p>
          </div>
          <div className="grid-3 mt-5">
            {KEY_FEATURES.map((f) => (
              <div className="card" key={f.title}>
                <span className={`icon-chip${f.alt ? ' alt' : ''}`}>
                  <f.icon />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <ul className="feature-bullets">
                  {f.bullets.map((b) => (
                    <li key={b}><Check /> {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="center mt-5">
            <Button to="/features/" variant="outline-dark">Explore All Features</Button>
          </div>
        </div>
      </section>

      {/* What Is AI Trading */}
      <section className="section bg-light">
        <div className="container">
          <div className="split split-reverse">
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
              <div className="mt-4" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <Button to="/ai-trading/">Explore AI Trading</Button>
                <Button to="/how-it-works/" variant="outline-dark">See How It Works</Button>
              </div>
            </div>
            <div className="split-media">
              <div className="media-frame">
                <RiskMockup />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section">
        <div className="container">
          <div className="center">
            <h2>Why Use AI Trading Tools?</h2>
            <p className="lead">
              AI trading tools don't replace your judgement. They help you do
              your best thinking, faster.
            </p>
          </div>
          <div className="grid-4 mt-5">
            {BENEFITS.map((b) => (
              <div className="card card-feature" key={b.title}>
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

      {/* Process (walletco tab style) */}
      <section className="section bg-dark">
        <div className="container">
          <div className="center">
            <h2>How Quantum Asset Ai Works</h2>
            <p className="lead">
              Four simple stages, from raw market data to your own informed
              decision.
            </p>
          </div>
          <ProcessTabs />
        </div>
      </section>

      {/* Review teaser */}
      <section className="section bg-light">
        <div className="container">
          <div className="center">
            <h2>Want A Closer Look First?</h2>
            <p className="lead">
              Our review page walks through what Quantum Asset Ai is, how it
              works, who it's for, and the things worth considering. It's an
              honest look at the platform, not a sales pitch.
            </p>
            <div className="mt-4">
              <Button to="/quantum-asset-ai-review/" icon>Read The Quantum Asset Ai Review</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Built for everyone + stats */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split-text">
              <h2>Built With Global Investors In Mind</h2>
              <p className="lead">
                Global investors approach the market in their own way, and
                Quantum Asset Ai reflects that. The platform is designed for
                people who want to understand their own markets, research local
                and global assets, and make considered decisions.
              </p>
              <ul className="checklist">
                <li><Check /> Local and global market focus</li>
                <li><Check /> Research tools for local and global markets</li>
                <li><Check /> Plain language with simple English and clear context</li>
                <li><Check /> Risk awareness built into the experience</li>
              </ul>
            </div>
            <div className="split-media">
              <div className="stats-row">
                <div className="stat-card">
                  <div className="stat-number">120+</div>
                  <div className="stat-label">Markets covered in one view</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">6</div>
                  <div className="stat-label">Core tools for your research</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">1</div>
                  <div className="stat-label">Clear dashboard for everything</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-light">
        <div className="container">
          <div className="center">
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {HOME_FAQS.map((f, i) => (
              <FaqItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
            ))}
          </div>
          <div className="center mt-4">
            <Link href="/faq/" className="btn btn-outline-dark">See All FAQs</Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section">        <div className="container">
          <div className="cta-band">
            <h2>Ready To Explore AI Trading?</h2>
            <p>
              Discover practical AI powered tools for market analysis and
              trading research.
            </p>
            <div className="cta-actions">
              <Button to="/register/" icon>Get Started</Button>
              <Button to="/how-it-works/" variant="outline-light">Learn More</Button>
            </div>
            <p className="fine-print">
              Trading involves risk. The value of investments can go down as
              well as up and you could lose the money you put in. Read our{' '}
              <Link href="/risk-disclaimer/">Risk Disclaimer</Link> before you
              start.
            </p>
          </div>

          <div className="container-narrow" style={{ marginTop: 48 }}>
            <RegisterForm />
          </div>
        </div>
      </section>
    </>
  )
}
