import Link from 'next/link'
import Seo from '../../components/Seo.jsx'
import Button from '../../components/Button.jsx'
import { Check } from '../../components/Icons.jsx'

export default function ThankYou() {
  return (
    <>
      <Seo
        title="Thank You | Quantum Asset Ai"
        description="Thanks for signing up with Quantum Asset Ai. Your request is in and our team will be in touch shortly."
      />

      <section className="section" style={{ paddingTop: '170px' }}>
        <div className="container">
          <div className="thank-card">
            <span className="thank-check"><Check /></span>
            <h1 style={{ fontSize: '2rem' }}>Thanks For Signing Up</h1>
            <p className="lead lead-muted mt-3">
              Your details have been received. Our team will reach out soon
              with the next steps to access the Quantum Asset Ai platform.
            </p>

            <div className="stats-row mt-4">
              <div className="stat-card" style={{ boxShadow: 'none', border: '1px solid #e6e6e6', padding: '24px 20px' }}>
                <div className="stat-number" style={{ fontSize: '1.5rem' }}>1</div>
                <div className="stat-label">Your request is in our system</div>
              </div>
              <div className="stat-card" style={{ boxShadow: 'none', border: '1px solid #e6e6e6', padding: '24px 20px' }}>
                <div className="stat-number" style={{ fontSize: '1.5rem' }}>2</div>
                <div className="stat-label">Our team reviews your details</div>
              </div>
              <div className="stat-card" style={{ boxShadow: 'none', border: '1px solid #e6e6e6', padding: '24px 20px' }}>
                <div className="stat-number" style={{ fontSize: '1.5rem' }}>3</div>
                <div className="stat-label">You get your next steps</div>
              </div>
            </div>

            <div className="mt-4">
              <Button to="/" icon>Back To Home</Button>
            </div>

            <p className="text-muted mt-4" style={{ fontSize: '0.8rem' }}>
              Trading involves risk. The value of investments can go down as
              well as up. Read our{' '}
              <Link href="/risk-disclaimer/">Risk Disclaimer</Link> before you
              start.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
