import Link from 'next/link'
import Seo from '../../components/Seo.jsx'

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms And Conditions | Quantum Asset Ai"
        description="Read the terms and conditions for using the Quantum Asset Ai website and services. Sign up only after you review them."
      />

      <section className="page-hero">
        <div className="container">
          <p className="breadcrumb">
            <Link href="/">Home</Link> / Terms And Conditions
          </p>
          <h1>Terms And Conditions</h1>
          <p className="lead">
            The rules for using the Quantum Asset Ai website and services.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose">
            <p className="updated">Last updated: October 2026</p>

            <h2>1. Acceptance Of These Terms</h2>
            <p>
              By visiting this website or using the Quantum Asset Ai services,
              you agree to these terms and conditions. If you do not agree with
              them, please do not use the website or the platform.
            </p>

            <h2>2. About Our Service</h2>
            <p>
              Quantum Asset Ai provides research and information tools for
              financial markets. It is not a broker, it does not hold or invest
              your money and it does not execute trades on your behalf.
            </p>
            <p>
              Everything on this website is for informational purposes only.
              Nothing here is financial advice or a recommendation to buy or
              sell any asset.
            </p>

            <h2>3. Your Account</h2>
            <p>
              When you register, you agree to provide accurate and complete
              information. You are responsible for keeping your account details
              safe and for everything that happens under your account.
            </p>

            <h2>4. Acceptable Use</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use the website or platform for any unlawful purpose</li>
              <li>Try to gain unauthorized access to our systems</li>
              <li>Interfere with the website's normal operation</li>
              <li>Copy or redistribute our content without permission</li>
            </ul>

            <h2>5. No Financial Advice</h2>
            <p>
              Our tools present market information in a clear way. They do not
              tell you what to buy, when to sell or how to invest. Any
              decision you make based on information from this website is your
              own decision and your own responsibility.
            </p>

            <h2>6. Risk Acknowledgement</h2>
            <p>
              You acknowledge that trading and investing involve substantial
              risk. You could lose the money you put in. Please read our{' '}
              <Link href="/risk-disclaimer/">Risk Disclaimer</Link> before you
              trade or invest.
            </p>

            <h2>7. Availability Of The Service</h2>
            <p>
              We work hard to keep the website available, but we do not promise
              that it will always be up, always fast or free of errors. We may
              update, change or pause parts of the service at any time.
            </p>

            <h2>8. Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos and
              code, belongs to Quantum Asset Ai or its licensors. You may use the
              website for your personal research but you may not copy or reuse
              our content for commercial purposes without written permission.
            </p>

            <h2>9. Limitation Of Liability</h2>
            <p>
              To the fullest extent permitted by law, Quantum Asset Ai is not
              liable for any loss or damage arising from your use of this
              website or the platform, including any trading losses you may
              face. You use the service at your own risk.
            </p>

            <h2>10. Third Party Links</h2>
            <p>
              The website may link to third party sites. We do not control
              those sites and we are not responsible for their content,
              privacy practices or services.
            </p>

            <h2>11. Changes To These Terms</h2>
            <p>
              We may update these terms from time to time. The latest version
              will always be posted on this page with the date of the update.
              Continued use of the website after a change means you accept the
              new terms.
            </p>

            <h2>12. Contact Us</h2>
            <p>
              If you have questions about these terms, please reach out to our
              team before using the website.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
