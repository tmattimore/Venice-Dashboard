"use client";

import { useState } from "react";

const repositoryUrl = "https://github.com/tmattimore/Venice-Dashboard";
const dashboardSourceUrl = `${repositoryUrl}/blob/main/app/page.tsx`;
const methodologySourceUrl = `${repositoryUrl}/blob/main/README.md`;
const baseScanContracts = {
  vvv: "https://basescan.org/token/0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
  staking: "https://basescan.org/address/0x321b7ff75154472B18EDb199033fF4D116F340Ff",
  diem: "https://basescan.org/token/0xf4d97f2da56e8c3098f3a8d538db630a2606a024",
};

const policyWindows = {
  "1M": {
    series: [
      { label: "W1", emissions: 62.5, burns: 11.5 },
      { label: "W2", emissions: 62.5, burns: 13.8 },
      { label: "W3", emissions: 62.5, burns: 12.2 },
      { label: "W4", emissions: 62.5, burns: 15.5 },
    ],
    emissions: "+3.00M",
    burns: "−0.64M",
    net: "+2.36M",
    netPercent: "≈ 2.9% of total supply",
    coverage: "21.2%",
    period: "Trailing 30-day annualized",
  },
  "3M": {
    series: [
      { label: "May", emissions: 417, burns: 49 },
      { label: "Jun", emissions: 333, burns: 57 },
      { label: "Jul", emissions: 250, burns: 53 },
    ],
    emissions: "+4.00M",
    burns: "−0.64M",
    net: "+3.36M",
    netPercent: "≈ 4.2% of total supply",
    coverage: "15.9%",
    period: "Trailing 90-day annualized",
  },
  "6M": {
    series: [
      { label: "Feb", emissions: 500, burns: 42 },
      { label: "Mar", emissions: 500, burns: 51 },
      { label: "Apr", emissions: 417, burns: 44 },
      { label: "May", emissions: 417, burns: 49 },
      { label: "Jun", emissions: 333, burns: 57 },
      { label: "Jul", emissions: 250, burns: 53 },
    ],
    emissions: "+4.83M",
    burns: "−0.59M",
    net: "+4.24M",
    netPercent: "≈ 5.3% of total supply",
    coverage: "12.2%",
    period: "Trailing six-month annualized",
  },
  "1Y": {
    series: [
      { label: "Q3 ’25", emissions: 3500, burns: 61 },
      { label: "Q4 ’25", emissions: 2250, burns: 104 },
      { label: "Q1 ’26", emissions: 1750, burns: 137 },
      { label: "Q2 ’26", emissions: 1167, burns: 150 },
    ],
    emissions: "+8.67M",
    burns: "−0.45M",
    net: "+8.22M",
    netPercent: "≈ 10.2% of total supply",
    coverage: "5.2%",
    period: "Trailing twelve months",
  },
} as const;

const burnFeed = [
  { type: "API credits", amount: "0.42 VVV", value: "$5.00", time: "14:32", tone: "cyan" },
  { type: "New Pro+", amount: "0.41 VVV", value: "$5.00", time: "14:19", tone: "violet" },
  { type: "New Max", amount: "0.82 VVV", value: "$10.00", time: "13:54", tone: "amber" },
  { type: "New Pro", amount: "0.16 VVV", value: "$2.00", time: "13:47", tone: "green" },
];

const confidence = {
  chain: { label: "Onchain", className: "confidence onchain" },
  derived: { label: "Derived", className: "confidence derived" },
  disclosed: { label: "Disclosed", className: "confidence disclosed" },
};

function Confidence({
  kind,
  href,
  label,
}: {
  kind: keyof typeof confidence;
  href?: string;
  label?: string;
}) {
  const item = confidence[kind];
  const badge = <>{item.label}{href ? <span aria-hidden="true"> ↗</span> : null}</>;

  if (href) {
    return (
      <a
        className={`${item.className} confidence-link`}
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={label ?? `View ${item.label} source on BaseScan`}
      >
        {badge}
      </a>
    );
  }

  return <span className={item.className}>{badge}</span>;
}

function MiniSparkline({ points, color = "var(--aqua)" }: { points: number[]; color?: string }) {
  const max = Math.max(...points);
  return (
    <div className="sparkline" aria-hidden="true">
      {points.map((point, index) => (
        <span
          key={index}
          style={{
            height: `${Math.max(12, (point / max) * 100)}%`,
            background: color,
            opacity: 0.35 + index / points.length / 1.8,
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [window, setWindow] = useState<keyof typeof policyWindows>("6M");
  const [methodOpen, setMethodOpen] = useState(false);
  const policy = policyWindows[window];
  const maxEmission = Math.max(...policy.series.map((item) => item.emissions));

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Venice VVV Intelligence home">
          <span className="brand-mark">V</span>
          <span>
            <strong>VVV Intelligence</strong>
            <small>Independent Venice analytics</small>
          </span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#supply">Supply</a>
          <a href="#diem">DIEM</a>
          <a href="#signals">Signals</a>
          <a href="#methodology">Methodology</a>
          <a href={repositoryUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
        </nav>
        <div className="network-status">
          <span className="status-dot" />
          Base mainnet
        </div>
      </header>

      <section className="hero" id="top">
        <div>
          <div className="eyebrow">Venice token economy · Research snapshot</div>
          <h1>Venice Growth<br />and <em>$VVV</em></h1>
          <p className="hero-copy">
            Follow dilution, burns, capital lock-up, and tokenized inference in one
            investor-grade view.
          </p>
        </div>
        <div className="hero-aside">
          <div className="snapshot-label">Snapshot date</div>
          <strong>23 JUL 2026</strong>
          <p>Historical research values while the verified Base indexer is being connected.</p>
          <a href="#methodology">Read data policy <span>↗</span></a>
        </div>
      </section>

      <section className="headline-grid" aria-label="Headline metrics">
        <article className="metric-card featured">
          <div className="metric-top">
            <span>Burn coverage</span>
            <Confidence kind="derived" />
          </div>
          <div className="metric-value">19.6<span>%</span></div>
          <div className="metric-sub">of current emissions offset</div>
          <div className="coverage-track"><span style={{ width: "19.6%" }} /></div>
          <div className="metric-foot">
            <span>Organic burns</span><strong>588K / yr</strong>
          </div>
        </article>

        <article className="metric-card">
          <div className="metric-top">
            <span>VVV total supply</span>
            <Confidence
              kind="chain"
              href={baseScanContracts.vvv}
              label="View the VVV token contract on BaseScan"
            />
          </div>
          <div className="metric-value">80.6<span>M</span></div>
          <div className="metric-sub positive">+2.41M annualized net issuance</div>
          <MiniSparkline points={[63, 66, 69, 72, 76, 81]} />
        </article>

        <article className="metric-card">
          <div className="metric-top">
            <span>VVV staked</span>
            <Confidence
              kind="chain"
              href={baseScanContracts.staking}
              label="View the sVVV staking contract on BaseScan"
            />
          </div>
          <div className="metric-value">33.0<span>M</span></div>
          <div className="metric-sub">68% of reported circulating supply</div>
          <MiniSparkline points={[42, 50, 55, 61, 65, 68]} color="var(--violet)" />
        </article>

        <article className="metric-card">
          <div className="metric-top">
            <span>DIEM supply</span>
            <Confidence
              kind="chain"
              href={baseScanContracts.diem}
              label="View the DIEM token contract on BaseScan"
            />
          </div>
          <div className="metric-value">37,180</div>
          <div className="metric-sub">97.8% of current 38K target</div>
          <div className="target-track"><span style={{ width: "97.8%" }} /></div>
          <div className="metric-foot"><span>Capacity ceiling</span><strong>$37.2K / day</strong></div>
        </article>
      </section>

      <section className="section" id="supply">
        <div className="section-heading">
          <div>
            <span className="section-number">01</span>
            <h2>Monetary policy</h2>
            <p>What Venice emits versus what the ecosystem removes.</p>
          </div>
          <div className="range-control" aria-label="Chart time range">
            {["1M", "3M", "6M", "1Y"].map((item) => (
              <button
                key={item}
                className={window === item ? "active" : ""}
                onClick={() => setWindow(item as keyof typeof policyWindows)}
                aria-pressed={window === item}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <a className="audit-link" href={dashboardSourceUrl} target="_blank" rel="noreferrer">
          Audit monetary-policy values on GitHub <span>↗</span>
        </a>

        <div className="policy-grid">
          <article className="panel chart-panel">
            <div className="panel-head">
              <div>
                <span className="panel-kicker">Monthly VVV flow</span>
                <h3>Emissions still outpace burns</h3>
              </div>
              <div className="legend"><span className="emission-key" /> Emissions <span className="burn-key" /> Burns</div>
            </div>
            <div className="flow-chart" role="img" aria-label="Monthly VVV emissions compared with burns">
              {policy.series.map((item) => (
                <div className="chart-column" key={item.label}>
                  <div className="bars">
                    <span
                      className="emission-bar"
                      style={{ height: `${Math.max(18, (item.emissions / maxEmission) * 142)}px` }}
                    />
                    <span
                      className="burn-bar"
                      style={{ height: `${Math.max(8, (item.burns / maxEmission) * 142)}px` }}
                    />
                  </div>
                  <small>{item.label}</small>
                </div>
              ))}
            </div>
            <div className="chart-note">
              <span>{policy.period}</span>
              <strong>{policy.emissions} emitted</strong>
              <strong>{policy.burns} organic burns</strong>
            </div>
          </article>

          <article className="panel net-panel">
            <div className="panel-kicker">{policy.period}</div>
            <div className="net-number">{policy.net}</div>
            <div className="net-percent">{policy.netPercent}</div>
            <div className="equation">
              <div><span>Gross emissions</span><strong>{policy.emissions}</strong></div>
              <div><span>Organic burns</span><strong>{policy.burns}</strong></div>
              <div className="result"><span>Net issuance</span><strong>{policy.net}</strong></div>
            </div>
            <p className="fine-print">
              Burn coverage {policy.coverage}. Excludes the exceptional 32.5M unclaimed-airdrop burn.
            </p>
          </article>
        </div>

        <article className="supply-strip">
          <div>
            <span className="panel-kicker">VVV capital map</span>
            <h3>Where the supply sits</h3>
          </div>
          <div className="supply-composition" aria-label="VVV supply composition">
            <span className="liquid" style={{ width: "46.5%" }} />
            <span className="staked" style={{ width: "30%" }} />
            <span className="locked" style={{ width: "10.5%" }} />
            <span className="controlled" style={{ width: "13%" }} />
          </div>
          <div className="composition-legend">
            <div><i className="liquid-dot" /><span>Liquid / other</span><strong>37.5M</strong></div>
            <div><i className="staked-dot" /><span>Staked, unlocked</span><strong>24.5M</strong></div>
            <div><i className="locked-dot" /><span>Locked for DIEM</span><strong>8.5M</strong></div>
            <div><i className="controlled-dot" /><span>Known controlled*</span><strong>10.1M</strong></div>
          </div>
          <p className="fine-print">Illustrative reconciliation pending complete treasury and vesting address verification.</p>
        </article>
      </section>

      <section className="section" id="diem">
        <div className="section-heading">
          <div>
            <span className="section-number">02</span>
            <h2>Tokenized inference</h2>
            <p>DIEM is perpetual daily API capacity—not debt, not a stablecoin.</p>
          </div>
          <Confidence
            kind="chain"
            href={baseScanContracts.diem}
            label="View the DIEM token contract on BaseScan"
          />
        </div>
        <a className="audit-link" href={dashboardSourceUrl} target="_blank" rel="noreferrer">
          Audit DIEM values on GitHub <span>↗</span>
        </a>

        <div className="diem-grid">
          <article className="panel curve-panel">
            <div className="panel-kicker">Mint curve position</div>
            <h3>Capacity is nearing its target</h3>
            <div className="curve-visual">
              <div className="curve-line" />
              <span className="curve-marker"><i />37,180</span>
              <span className="target-marker">38K target</span>
            </div>
            <div className="curve-stats">
              <div><span>Current mint rate</span><strong>≈112 sVVV</strong><small>per DIEM</small></div>
              <div><span>sVVV locked</span><strong>≈8.6M</strong><small>continues at 80% yield</small></div>
            </div>
          </article>

          <article className="panel capacity-panel">
            <span className="panel-kicker">Maximum credit entitlement</span>
            <div className="capacity-value">$37,180<span>/ day</span></div>
            <div className="capacity-annual">$13.57M annualized capacity</div>
            <div className="warning">
              <strong>Capacity ≠ usage</strong>
              <p>Credits refresh daily. Venice does not publish how much entitled capacity is actually consumed.</p>
            </div>
          </article>

          <article className="panel payback-panel">
            <span className="panel-kicker">Market-implied payback</span>
            <div className="payback-value">3.75<span>years</span></div>
            <p>At a $1,370 DIEM price and maximum use of $365 in annual credits.</p>
            <div className="formula">$1,370 ÷ $365 = 3.75</div>
            <small>Not a financial yield. Depends on usage and Venice service continuity.</small>
          </article>
        </div>
      </section>

      <section className="section" id="signals">
        <div className="section-heading">
          <div>
            <span className="section-number">03</span>
            <h2>Business signals</h2>
            <p>What Base can reveal—and what it cannot.</p>
          </div>
          <Confidence kind="derived" />
        </div>
        <a className="audit-link" href={dashboardSourceUrl} target="_blank" rel="noreferrer">
          Audit business-signal examples on GitHub <span>↗</span>
        </a>

        <div className="signals-grid">
          <article className="panel feed-panel">
            <div className="panel-head">
              <div>
                <span className="panel-kicker">Programmatic burn feed</span>
                <h3>Qualifying events</h3>
              </div>
              <span className="live-chip"><i /> Research sample</span>
            </div>
            <div className="burn-feed">
              {burnFeed.map((item, index) => (
                <div className="burn-row" key={index}>
                  <span className={`burn-icon ${item.tone}`}>↓</span>
                  <div><strong>{item.type}</strong><small>{item.time} UTC · Base</small></div>
                  <span>{item.amount}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
            <a className="text-link" href="#methodology">How events are classified <span>→</span></a>
          </article>

          <article className="panel truth-panel">
            <span className="panel-kicker">Observable business layer</span>
            <h3>Purchases, not revenue</h3>
            <div className="truth-list">
              <div>
                <span className="truth-mark yes">✓</span>
                <p><strong>New subscription events</strong><small>Tier-weighted programmatic burns</small></p>
              </div>
              <div>
                <span className="truth-mark yes">✓</span>
                <p><strong>API credit purchases</strong><small>5% burn program; prepaid billings proxy</small></p>
              </div>
              <div>
                <span className="truth-mark partial">~</span>
                <p><strong>x402 USDC top-ups</strong><small>Attributable after receiver verification</small></p>
              </div>
              <div>
                <span className="truth-mark no">×</span>
                <p><strong>ARR, churn & API usage</strong><small>Not publicly observable onchain</small></p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="methodology" id="methodology">
        <div>
          <span className="section-number">04</span>
          <h2>Trust the method,<br />not the headline.</h2>
        </div>
        <div className="method-content">
          <p>
            Every metric is labeled by evidence class. Raw contract state outranks
            derived calculations; dated company disclosures never masquerade as
            onchain facts.
          </p>
          <p>
            The current snapshot values are public in the repository. Read the
            metric glossary and audit limitations before relying on a number.
          </p>
          <div className="method-source-links">
            <a href={methodologySourceUrl} target="_blank" rel="noreferrer">Metric glossary on GitHub ↗</a>
            <a href={dashboardSourceUrl} target="_blank" rel="noreferrer">Dashboard source ↗</a>
          </div>
          <div className="confidence-key">
            <Confidence kind="chain" /><span>Direct contract state or decoded event</span>
            <Confidence kind="derived" /><span>Reproducible calculation from public inputs</span>
            <Confidence kind="disclosed" /><span>Dated public statement from Venice</span>
          </div>
          <div className="assumption-register" aria-labelledby="assumption-register-title">
            <div className="assumption-register-head">
              <span className="eyebrow" id="assumption-register-title">Assumption register</span>
              <small>What each signal can—and cannot—support</small>
            </div>
            <article>
              <span className="assumption-class observed">Observed</span>
              <h3>Burns and payment inputs</h3>
              <p>VVV burn events, VVV amounts, transaction times, and verified USDC swap inputs are public Base data.</p>
              <small>Does not by itself reveal revenue, customer type, usage, churn, or the share of revenue allocated to a discretionary buyback.</small>
            </article>
            <article>
              <span className="assumption-class mechanical">Mechanical</span>
              <h3>API credit purchases</h3>
              <p><code>verified credit-burn USD × 20</code>, based on the disclosed $5 burn per $100 of credits purchased.</p>
              <small>This estimates prepaid purchases or billings—not credits consumed, recognized revenue, recurring revenue, or ARR. Prefer verified USDC input; historical VVV price is a fallback.</small>
            </article>
            <article>
              <span className="assumption-class mechanical">Mechanical</span>
              <h3>Subscription events</h3>
              <p>Classified $2 / $5 / $10 burns count qualifying tier events under the published program.</p>
              <small>They do not establish renewals, active subscribers, refunds, churn, or MRR. “New subscription” versus “every payment” must be verified before treating later events as renewals.</small>
            </article>
            <article>
              <span className="assumption-class modeled">Modeled</span>
              <h3>Revenue and ARR scenarios</h3>
              <p>Any gross-up, API-to-subscription multiplier, churn rate, tier mix, or annualization is an analyst input and must be displayed beside the output.</p>
              <small>Venice’s $70M+ figure is a dated, management-disclosed annualized run rate—not audited trailing revenue. Short-window pace × 365 is not ARR.</small>
            </article>
            <article>
              <span className="assumption-class mechanical">Mechanical</span>
              <h3>Net issuance and “deflation”</h3>
              <p><code>VVV issued − VVV burned</code> over the same block-time window. Deflation begins only when token units burned exceed token units issued.</p>
              <small>A dollar threshold such as ~$37M at ~$12.50/VVV is a price-sensitive snapshot: approximately 3M VVV annual emissions × token price. It is not a fixed protocol threshold.</small>
            </article>
            <article>
              <span className="assumption-class unknown">Unknown</span>
              <h3>Usage and revenue recognition</h3>
              <p>Actual API consumption, unused balances, enterprise contracts, offchain payments, refunds, and accounting recognition are not publicly observable today.</p>
              <small>DIEM deposited × $1/day measures maximum credit entitlement. It is capacity, not consumption or revenue.</small>
            </article>
          </div>
          <button className="method-button" onClick={() => setMethodOpen(!methodOpen)} aria-expanded={methodOpen}>
            {methodOpen ? "Close methodology" : "Open methodology"} <span>{methodOpen ? "−" : "+"}</span>
          </button>
          {methodOpen && (
            <div className="method-detail">
              <p><strong>Burn coverage</strong> = recurring organic burns ÷ gross emissions over matching windows.</p>
              <p><strong>Activated capacity</strong> = DIEM deposited for API access × $1/day. It does not measure credits consumed.</p>
              <p><strong>Supply policy</strong> excludes exceptional airdrop burns from the headline run rate.</p>
            </div>
          )}
        </div>
      </section>

      <footer>
        <div className="brand footer-brand">
          <span className="brand-mark">V</span>
          <span><strong>VVV Intelligence</strong><small>Independent research</small></span>
        </div>
        <p>Data is informational and not investment advice. Not affiliated with or endorsed by Venice AI.</p>
        <div className="footer-links">
          <a href={repositoryUrl} target="_blank" rel="noreferrer">Audit on GitHub ↗</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
