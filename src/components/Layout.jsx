import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Menu, X } from './Icons.jsx'

const NAV_LINKS = [
  { to: '/ai-trading/', label: 'AI Trading' },
  { to: '/features/', label: 'AI Trading Features' },
  { to: '/how-it-works/', label: 'How Quantum Asset Ai Works' },
  { to: '/quantum-asset-ai-review/', label: 'Quantum Asset Ai Review' },
  { to: '/faq/', label: 'Frequently Asked Questions' },
]

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Quantum Asset Ai Home">
      <img
        src="/images/Quantum-Asset-Ai-Logo1.webp"
        alt="Quantum Asset Ai logo"
        className="brand-logo"
        width="143"
        height="34"
      />
    </Link>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setOpen(false)
  }, [router.asPath])

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Brand />
        <ul className="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <Link href={link.to}>{link.label}</Link>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <button
            className="menu-button"
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X style={{ width: 22, height: 22, color: '#ffffff' }} />
            ) : (
              <>
                <span className="burger-line" />
                <span className="burger-line" />
                <span className="burger-line" />
              </>
            )}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-menu open">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} href={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Brand />
            <p className="footer-para">
              Quantum Asset Ai brings market data, patterns and risk into one
              clear view. You research, you decide.
            </p>
          </div>
          <div className="footer-cols">
            <div className="footer-col">
              <h4>Pages</h4>
              <ul>
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link href={link.to}>{link.label}</Link>
                  </li>
                ))}
                <li><Link href="/contact-us/">Contact Us</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <ul>
                <li><Link href="/terms-and-conditions/">Terms And Conditions</Link></li>
                <li><Link href="/privacy-policy/">Privacy Policy</Link></li>
                <li><Link href="/risk-disclaimer/">Risk Disclaimer</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Quantum Asset Ai. All rights reserved.</span>
          <span>
            <Link href="/privacy-policy/">Privacy</Link> ·{' '}
            <Link href="/terms-and-conditions/">Terms</Link>
          </span>
        </div>

        <p className="footer-risk">
          Trading involves risk. The value of investments can go down as well
          as up and you could lose the money you put in. Quantum Asset Ai
          provides research tools and information, not financial advice, and it
          does not trade money on your behalf. Past performance does not
          guarantee future results. Read our{' '}
          <Link href="/risk-disclaimer/">Risk Disclaimer</Link> before you start.
        </p>
      </div>
    </footer>
  )
}

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}
