import Link from 'next/link'
import Seo from '../../components/Seo.jsx'
import Button from '../../components/Button.jsx'
import { StepsMockup } from '../../components/Mockups.jsx'
import { Database, Layers, Clock, Check, Shield, Eye, ListCheck } from '../../components/Icons.jsx'

const STAGES = [
  { icon: Database, title: 'Market Data', text: 'The platform gathers and organises market information.' },
  { icon: Layers, title: 'AI Analysis', text: 'AI reviews the data for patterns, trends and signals.' },
  { icon: Clock, title: 'Trading Insights', text: 'You get clear, plain language insights to review.' },
  { icon: Check, title: 'Your Decision', text: 'You decide what to do, based on your own research and risk.' },
]

const JOURNEY = [
  { title: 'Get Familiar', text: 'Spend a little time exploring the platform and how it\'s laid out.' },
  { title: 'Choose A Market', text: 'Pick the stocks or markets you want to research.' },
  { title: 'Review AI Insights', text: 'Read the patterns, trends and signals the AI has surfaced.' },
  { title: 'Consider Risk', text: 'Think about the downside and how it fits your own situation.' },
  { title: 'Make Your Decision', text: 'Decide what to do, on your own terms and at your own pace.' },
]

const EXPECT = [
  { icon: Shield, alt: false, title: 'No Guaranteed Outcomes', text: 'We don\'t promise profits or certain results. You\'ll always get an honest view of what AI can and can\'t do.' },
  { icon: Eye, alt: true, title: 'You Stay In Control', text: 'Nothing happens without your input. The platform supports your decisions, it never makes them for you.' },
  { icon: ListCheck, alt: false, title: 'Support For Your Research', text: 'Every feature is built to make your research clearer and faster, not to replace your own thinking.' },
]

export default function HowItWorks() {
  return (
    <>
      <Seo
        title="How Quantum Asset Ai Works | Simple Step By Step Guide"
        description="Find out how Quantum Asset Ai works in four simple stages. From market data to your decision. See the steps and sign up."
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-grid">
            <div className="page-hero-content">
              <p className="breadcrumb">
                <Link href="/">Home</Link> / How It Works
              </p>
              <h1>How Quantum Asset Ai Works</h1>
              <p className="lead">
                Quantum Asset Ai turns market data into clear, plain language
                insights. Here's the full journey, from your first look to your
                final decision.
              </p>
              <div className="hero-actions" style={{ marginTop: 28 }}>
                <Button to="/register/" icon>Get Started</Button>
                <Button to="/features/" variant="outline-light">Explore Features</Button>
              </div>
            </div>
            <div className="page-hero-media">
              <StepsMockup />
            </div>
          </div>
        </div>
      </section>

      {/* The Simple Flow */}
      <section className="section">
        <div className="container">
          <div className="center">
            <h2>Four Stages, From Data To Decision</h2>
            <p className="lead">
              Everything Quantum Asset Ai does follows the same simple path.
            </p>
          </div>
          <div className="grid-4 mt-5">
            {STAGES.map((s) => (
              <div className="card card-feature" key={s.title}>
                <span className="icon-chip"><s.icon /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Your Journey */}
      <section className="section bg-light">
        <div className="container">
          <div className="center">
            <h2>Your Step By Step Journey</h2>
            <p className="lead">
              Here's what it looks like from your side, one step at a time.
            </p>
          </div>
          <div className="steps">
            {JOURNEY.map((s, i) => (
              <div className="step" key={s.title}>
                <span className="step-num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What To Expect */}
      <section className="section bg-dark">
        <div className="container">
          <div className="center">
            <h2>A Clear, Honest Experience</h2>
          </div>
          <div className="grid-3 mt-5">
            {EXPECT.map((e) => (
              <div className="card" key={e.title}>
                <span className={`icon-chip${e.alt ? ' alt' : ''}`}>
                  <e.icon />
                </span>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>See The Process In Action</h2>
            <p>
              Explore the features that power the Quantum Asset Ai journey and
              decide if it's right for you.
            </p>
            <div className="cta-actions">
              <Button to="/register/" icon>Get Started</Button>
              <Button to="/faq/" variant="outline-light">Read The FAQ</Button>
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
