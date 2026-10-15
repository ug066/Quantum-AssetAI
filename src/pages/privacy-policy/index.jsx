import Link from 'next/link'
import Seo from '../../components/Seo.jsx'

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy | Quantum Asset Ai"
        description="See how Quantum Asset Ai collects, uses and protects your personal information. Read our privacy policy before signing up."
      />

      <section className="page-hero">
        <div className="container">
          <p className="breadcrumb">
            <Link href="/">Home</Link> / Privacy Policy
          </p>
          <h1>Privacy Policy</h1>
          <p className="lead">
            How we collect, use and protect your personal information.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose">
            <p className="updated">Last updated: October 2026</p>

            <h2>1. Who We Are</h2>
            <p>
              Quantum Asset Ai operates the Quantum Asset Ai website and platform.
              This policy explains what personal information we collect when
              you visit our site or sign up for our services, and how we use
              it.
            </p>

            <h2>2. Information We Collect</h2>
            <p>When you use our registration form, we collect:</p>
            <ul>
              <li>Your first name and last name</li>
              <li>Your email address</li>
              <li>Your phone number and country</li>
            </ul>
            <p>
              We may also collect basic technical information automatically,
              such as your browser type, device type and the pages you visit.
              This helps us understand how the site is used.
            </p>

            <h2>3. How We Use Your Information</h2>
            <p>We use the information you provide to:</p>
            <ul>
              <li>Set up your account and process your registration</li>
              <li>Contact you about the next steps for your account</li>
              <li>Answer questions and provide support</li>
              <li>Improve the website and the platform experience</li>
            </ul>
            <p>
              We do not sell your personal information to anyone.
            </p>

            <h2>4. How We Share Your Information</h2>
            <p>
              We only share your information with service providers who help us
              run the website and the registration process, and only when it is
              needed to provide the service. We may also share information when
              required by law.
            </p>

            <h2>5. How We Protect Your Information</h2>
            <p>
              We use reasonable technical and organizational measures to keep
              your information safe from loss, misuse and unauthorized access.
              No method of transmission over the internet is completely secure,
              so we cannot promise absolute security.
            </p>

            <h2>6. How Long We Keep Your Information</h2>
            <p>
              We keep your information for as long as it is needed to provide
              our services and to meet our legal obligations. When it is no
              longer needed, we delete or anonymize it.
            </p>

            <h2>7. Cookies</h2>
            <p>
              Our website may use basic cookies to remember your preferences
              and understand how visitors use the site. You can control or
              disable cookies through your browser settings, but some parts of
              the site may not work as expected if you do.
            </p>

            <h2>8. Your Rights</h2>
            <p>
              Depending on where you live, you may have the right to access,
              correct or delete the personal information we hold about you. To
              make a request, contact our team and we will respond as quickly
              as we can.
            </p>

            <h2>9. Children</h2>
            <p>
              Our services are not intended for anyone under the age of 18. We
              do not knowingly collect personal information from children.
            </p>

            <h2>10. Changes To This Policy</h2>
            <p>
              We may update this policy from time to time. When we do, we will
              update the date at the top of this page. Please check back now
              and then.
            </p>

            <h2>11. Contact Us</h2>
            <p>
              If you have questions about this privacy policy or your personal
              information, please reach out to our team.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
