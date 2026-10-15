import Link from 'next/link'
import Seo from '../../components/Seo.jsx'

export default function RiskDisclaimer() {
  return (
    <>
      <Seo
        title="Risk Disclaimer | Quantum Asset Ai"
        description="Trading involves real risk. Read the Quantum Asset Ai risk disclaimer before you trade or sign up for any platform."
      />

      <section className="page-hero">
        <div className="container">
          <p className="breadcrumb">
            <Link href="/">Home</Link> / Risk Disclaimer
          </p>
          <h1>Risk Disclaimer</h1>
          <p className="lead">
            Please read this page carefully before you use Quantum Asset Ai or
            trade in any financial market.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose">
            <p className="updated">Last updated: October 2026</p>

            <h2>1. Trading Involves Real Risk</h2>
            <p>
              Trading and investing carry a high level of risk. The value of
              investments can go down as well as up, and you could lose some or
              all of the money you put in. Past performance does not guarantee
              future results, and no market movement is ever certain.
            </p>
            <p>
              You should never trade with money you cannot afford to lose. If
              you are unsure whether trading is right for you, speak to a
              qualified financial adviser first.
            </p>

            <h2>2. We Are Not Financial Advisers</h2>
            <p>
              Quantum Asset Ai is a research and information platform. Nothing
              on this website is financial advice, investment advice or a
              recommendation to buy or sell anything. Our tools summarize
              market information. They do not tell you what to do with your
              money.
            </p>

            <h2>3. We Are Not A Broker</h2>
            <p>
              Quantum Asset Ai is not a broker, an exchange or a fund manager. We
              do not hold your money, we do not execute trades for you and we
              do not act on your behalf in any financial market.
            </p>

            <h2>4. AI Has Limits</h2>
            <p>
              Our AI tools review market data and highlight possible patterns,
              trends and risks. These are informational outputs, not
              predictions. AI cannot see the future, and no tool can guarantee
              an outcome. Markets are unpredictable, and any analysis we show
              you may turn out to be wrong.
            </p>

            <h2>5. No Guaranteed Returns</h2>
            <p>
              We do not promise profits, returns or results of any kind. Be
              very careful with any platform or person that does. A claim of
              guaranteed or automatic profits is one of the strongest warning
              signs in this industry.
            </p>

            <h2>6. Your Decisions Are Your Own</h2>
            <p>
              Every trading decision you make is yours, and so is the outcome.
              You are fully responsible for your own choices, your own risk
              level and any losses you may face. Our tools support your
              research. They never replace your judgement.
            </p>

            <h2>7. Market Volatility</h2>
            <p>
              Financial markets can move quickly and unexpectedly. Prices can
              gap, liquidity can dry up and information can change in seconds.
              What looks like a clear pattern today may mean nothing tomorrow.
              Always consider the worst case before you act.
            </p>

            <h2>8. Contact Us</h2>
            <p>
              If you have questions about this disclaimer, please reach out to
              our team before using the platform.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
