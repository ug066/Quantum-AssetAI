/* Stylized dashboard mockups built with plain HTML and SVG.
   They stand in for product screenshots so the design reads
   like the reference layout without using its images. */

function ChartSvg({ color = '#135AC9' }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 92 L40 84 L80 88 L120 66 L160 70 L200 44 L240 52 L280 24 L320 30 L320 120 L0 120 Z"
        fill="url(#chartFill)"
      />
      <path
        d="M0 92 L40 84 L80 88 L120 66 L160 70 L200 44 L240 52 L280 24 L320 30"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="280" cy="24" r="4" fill={color} />
    </svg>
  )
}

export function HeroMockup() {
  return (
    <div className="mock-dashboard">
      <div className="mock-topbar">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot blue" />
        <span className="mock-title">Quantum Asset Ai Dashboard</span>
      </div>
      <div className="mock-body">
        <div className="mock-row">
          <div className="mock-chip">
            <span className="chip-label">Portfolio Value</span>
            <span className="chip-value">$48,260.90</span>
            <span className="chip-up">+12.4% this month</span>
          </div>
          <div className="mock-chip">
            <span className="chip-label">Markets Watched</span>
            <span className="chip-value">14</span>
            <span className="chip-up">3 new signals</span>
          </div>
        </div>
        <div className="mock-chart">
          <ChartSvg />
        </div>
        <div className="mock-list">
          <div className="mock-list-row">
            <span>BTC / USD</span>
            <span className="chip-up">+3.2%</span>
          </div>
          <div className="mock-list-row">
            <span>ETH / USD</span>
            <span className="chip-up">+1.8%</span>
          </div>
          <div className="mock-list-row">
            <span>Gold Spot</span>
            <span className="chip-down">-0.4%</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function InsightMockup() {
  return (
    <div className="mock-dashboard">
      <div className="mock-topbar">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot blue" />
        <span className="mock-title">Pattern Scan</span>
      </div>
      <div className="mock-body">
        <div className="mock-list">
          <div className="mock-list-row">
            <span>Uptrend Detected</span>
            <span className="chip-up">Strong</span>
          </div>
          <div className="mock-list-row">
            <span>Support Level</span>
            <span>$3,412</span>
          </div>
          <div className="mock-list-row">
            <span>Resistance Level</span>
            <span>$3,890</span>
          </div>
          <div className="mock-list-row">
            <span>Risk Flag</span>
            <span className="chip-down">Medium</span>
          </div>
        </div>
        <div className="mock-chart">
          <ChartSvg color="#7aa8e8" />
        </div>
      </div>
    </div>
  )
}

export function RiskMockup() {
  return (
    <div className="mock-dashboard">
      <div className="mock-topbar">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot blue" />
        <span className="mock-title">Risk Check</span>
      </div>
      <div className="mock-body">
        <div className="mock-row">
          <div className="mock-chip">
            <span className="chip-label">Possible Upside</span>
            <span className="chip-value chip-up">+18%</span>
          </div>
          <div className="mock-chip">
            <span className="chip-label">Possible Downside</span>
            <span className="chip-value chip-down">-11%</span>
          </div>
        </div>
        <div className="mock-list">
          <div className="mock-list-row">
            <span>Volatility</span>
            <span>High</span>
          </div>
          <div className="mock-list-row">
            <span>News Events This Week</span>
            <span>2</span>
          </div>
          <div className="mock-list-row">
            <span>Decision</span>
            <span>Yours</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function StepsMockup() {
  return (
    <div className="mock-dashboard">
      <div className="mock-topbar">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot blue" />
        <span className="mock-title">Daily Brief</span>
      </div>
      <div className="mock-body">
        <div className="mock-list">
          <div className="mock-list-row">
            <span>1. Markets Scanned</span>
            <span>120</span>
          </div>
          <div className="mock-list-row">
            <span>2. Patterns Found</span>
            <span>9</span>
          </div>
          <div className="mock-list-row">
            <span>3. Summaries Ready</span>
            <span>9</span>
          </div>
          <div className="mock-list-row">
            <span>4. Your Review</span>
            <span>Now</span>
          </div>
        </div>
        <div className="mock-chart">
          <ChartSvg />
        </div>
      </div>
    </div>
  )
}
