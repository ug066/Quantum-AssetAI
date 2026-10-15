import Link from 'next/link'
import Seo from '../../components/Seo.jsx'
import RegisterForm from '../../components/RegisterForm.jsx'
import { Check, AlertTriangle } from '../../components/Icons.jsx'
import { InsightMockup } from '../../components/Mockups.jsx'

export async function getServerSideProps() {
  return { props: {} }
}

export default function Register() {
  return (
    <>
      <Seo
        title="Register With Quantum Asset Ai"
        description="Create your free Quantum Asset Ai account and start researching markets with clear AI powered tools. Sign up in under two minutes."
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-grid">
            <div className="page-hero-content">
              <p className="breadcrumb">
                <Link href="/">Home</Link> / Register
              </p>
              <h1>Create Your Quantum Asset Ai Account</h1>
              <p className="lead">
                Enter your details below to get started with the Quantum Asset
                Ai platform. Our team will be in touch with the next steps.
              </p>
            </div>
            <div className="page-hero-media">
              <InsightMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Form section */}
      <section className="section">
        <div className="container">
          <div className="split" style={{ alignItems: 'flex-start' }}>
            <div className="split-text">
              <h2>Start Your Research Journey</h2>
              <p className="lead">
                Registration is quick and gives you access to AI assisted tools
                for market analysis, pattern recognition and trend insights.
              </p>
              <ul className="checklist">
                <li><Check /> No payment required to register</li>
                <li><Check /> Your details are used only to set up your account</li>
                <li><Check /> Plain language tools built for investors everywhere</li>
              </ul>
              <div className="mt-4 notice caution">
                <AlertTriangle />
                <p>
                  <strong>Trading involves risk.</strong> The value of
                  investments can go down as well as up, and you could lose the
                  money you put in. Read our{' '}
                  <Link href="/risk-disclaimer/">Risk Disclaimer</Link> before
                  you start.
                </p>
              </div>
            </div>
            <div className="split-media" style={{ justifyContent: 'flex-start' }}>
              <RegisterForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
