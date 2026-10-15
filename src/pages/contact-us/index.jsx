import Link from 'next/link'
import Seo from '../../components/Seo.jsx'
import RegisterForm from '../../components/RegisterForm.jsx'
import { Check, AlertTriangle } from '../../components/Icons.jsx'
import { InsightMockup } from '../../components/Mockups.jsx'

export default function ContactUs() {
  return (
    <>
      <Seo
        title="Contact Us | Quantum Asset Ai"
        description="Have a question about Quantum Asset Ai? Send your details through our contact form and our team will get back to you soon."
      />

      {/* Hero */}
      <section className="page-hero">        <div className="container">
          <div className="page-hero-grid">
            <div className="page-hero-content">
              <p className="breadcrumb">
                <Link href="/">Home</Link> / Contact Us
              </p>
              <h1>Contact Us</h1>
              <p className="lead">
                Have a question about the Quantum Asset Ai platform? Fill in
                your details below and our team will be in touch with the next
                steps.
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
              <h2>Get In Touch</h2>
              <p className="lead">
                Whether you are just exploring or ready to get started, the
                quickest way to reach us is through the form. We review every
                message and respond as soon as we can.
              </p>
              <ul className="checklist">
                <li><Check /> No payment required to get in touch</li>
                <li><Check /> Your details are used only to respond to you</li>
                <li><Check /> Plain language answers, no jargon</li>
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
