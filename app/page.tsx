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
    netPercent: "2.9%",
    coverage: "21.2%",
    period: "30-day pace, annualized",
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
    netPercent: "4.2%",
    coverage: "15.9%",
    period: "90-day pace, annualized",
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
    netPercent: "5.3%",
    coverage: "12.2%",
    period: "Six-month pace, annualized",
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
    netPercent: "10.2%",
    coverage: "5.2%",
    period: "Trailing twelve months",
  },
} as const;

const burnFeed = [
  { type: "API credits", detail: "Programmatic 5% burn", amount: "0.42 VVV", value: "$5.00", time: "14:32" },
  { type: "New Pro+", detail: "Qualifying tier event", amount: "0.41 VVV", value: "$5.00", time: "14:19" },
  { type: "New Max", detail: "Qualifying tier event", amount: "0.82 VVV", value: "$10.00", time: "13:54" },
  { type: "New Pro", detail: "Qualifying tier event", amount: "0.16 VVV", value: "$2.00", time: "13:47" },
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
      <a className={`${item.className} confidence-link`} href={href} target="_blank" rel="noreferrer"
        aria-label={label ?? `View ${item.label} source on BaseScan`}>
        {badge}
      </a>
    );
  }
  return <span className={item.className}>{badge}</span>;
}

function Kpi({
  label,
  value,
  unit,
  change,
  description,
  kind,
  href,
  tone = "",
}: {
  label: string;
  value: string;
  unit?: string;
  change: string;
  description: string;
  kind: keyof typeof confidence;
  href?: string;
  tone?: string;
}) {
  return (
    <article className={`kpi-card ${tone}`}>
      <div className="kpi-head">
        <span>{label}</span>
        <Confidence kind={kind} href={href} label={`Open source for ${label}`} />
      </div>
      <div className="kpi-value">{value}{unit && <small>{unit}</small>}</div>
      <div className="kpi-change">{change}</div>
      <p>{description}</p>
    </article>
  );
}

export default function Home() {
  const [window, setWindow] = useState<keyof typeof policyWindows>("6M");
  const [methodOpen, setMethodOpen] = useState(false);
  const policy = policyWindows[window];
  const maxEmission = Math.max(...policy.series.map((item) => item.emissions));

  return (
    <main id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="VVV Intelligence overview">
          <span className="brand-mark">V</span>
          <span><strong>VVV Intelligence</strong><small>Base analytics</small></span>
        </a>
        <nav aria-label="Dashboard sections">
          <a href="#overview">Overview</a>
          <a href="#supply">Supply & burns</a>
          <a href="#diem">DIEM</a>
          <a href="#signals">Business signals</a>
          <a href="#methodology">Methodology</a>
        </nav>
        <div className="header-actions">
          <a href={repositoryUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
          <span className="network-status"><i /> Base</span>
        </div>
      </header>

      <div className="dashboard-shell">
        <section className="dashboard-intro" id="overview">
          <div>
            <div className="breadcrumb">Dashboards / Venice / Token economy</div>
            <h1>Venice Growth and $VVV</h1>
            <p>Independent investor dashboard for supply, staking, burns, DIEM capacity, and observable business activity on Base.</p>
          </div>
          <div className="snapshot-card">
            <span>Research snapshot</span>
            <strong>23 Jul 2026 · 17:00 UTC</strong>
            <small>Historical values while the verified indexer is connected</small>
          </div>
        </section>

        <div className="toolbar" aria-label="Dashboard context">
          <div className="toolbar-group">
            <span className="toolbar-label">Network</span>
            <button className="select-button"><i /> Base mainnet <b>⌄</b></button>
          </div>
          <div className="toolbar-group">
            <span className="toolbar-label">Data status</span>
            <span className="status-pill warning">Research snapshot</span>
          </div>
          <div className="toolbar-note">
            <span>Evidence policy</span>
            <strong>Onchain &gt; derived &gt; disclosed</strong>
          </div>
          <a className="toolbar-link" href="#methodology">Definitions & assumptions →</a>
        </div>

        <section className="kpi-section" aria-labelledby="market-overview-title">
          <div className="section-title-row">
            <div><h2 id="market-overview-title">Market overview</h2><p>The token economy at a glance. Every number includes its interpretation and evidence class.</p></div>
            <span>8 metrics</span>
          </div>
          <div className="kpi-grid">
            <Kpi label="VVV total supply" value="80.6" unit="M" change="+2.41M annualized net issuance"
              description="All VVV currently outstanding after minting and burns. This is not the same as liquid float."
              kind="chain" href={baseScanContracts.vvv} />
            <Kpi label="Reported circulating" value="48.5" unit="M" change="60.2% of total supply"
              description="Reported circulating units. Treasury classification and vesting-address verification remain incomplete."
              kind="derived" />
            <Kpi label="VVV staked" value="33.0" unit="M" change="68.0% of reported circulating"
              description="VVV deposited in the staking system, including positions that may also support DIEM."
              kind="chain" href={baseScanContracts.staking} />
            <Kpi label="Locked for DIEM" value="8.6" unit="M" change="26.1% of staked VVV"
              description="Approximate sVVV committed behind DIEM. Locked stake continues earning under protocol rules."
              kind="derived" />
            <Kpi label="Gross emissions" value="3.00" unit="M/yr" change="Current issuance policy"
              description="Annualized VVV created for stakers and other protocol recipients before any burns."
              kind="disclosed" tone="amber" />
            <Kpi label="Organic burns" value="588" unit="K/yr" change="Excludes the 32.5M airdrop burn"
              description="Recurring programmatic and discretionary burns, annualized from the current research window."
              kind="derived" tone="aqua" />
            <Kpi label="Burn coverage" value="19.6" unit="%" change="0.196 VVV removed per 1 VVV issued"
              description="Recurring organic burns divided by gross emissions over matched periods. Higher is better for supply."
              kind="derived" tone="aqua" />
            <Kpi label="DIEM supply" value="37,180" change="97.8% of the current 38K target"
              description="Tokenized daily AI credit capacity. One DIEM entitles its holder to $1 of credits per day."
              kind="chain" href={baseScanContracts.diem} />
          </div>
        </section>

        <section className="readout panel" aria-labelledby="readout-title">
          <div className="readout-head"><span className="panel-kicker">Investor readout</span><h2 id="readout-title">What the snapshot says</h2></div>
          <div className="readout-grid">
            <article><span className="signal negative">Dilutive</span><strong>Emissions still exceed burns</strong><p>At the current research pace, organic burns offset 19.6% of issuance. Net supply is still expanding.</p></article>
            <article><span className="signal positive">High lock-up</span><strong>68% of reported float is staked</strong><p>Staking reduces immediately liquid supply, though treasury and vesting wallets still matter for true float.</p></article>
            <article><span className="signal neutral">Near target</span><strong>DIEM is at 97.8% of target</strong><p>Capacity creation is close to the current target. This measures entitlement, not actual API consumption.</p></article>
            <article><span className="signal caution">Unverified</span><strong>Revenue remains a modeled range</strong><p>Credit burns reveal purchases. Subscription burns reveal qualifying events. Neither provides audited ARR.</p></article>
          </div>
        </section>

        <section className="dashboard-section" id="supply">
          <div className="section-title-row">
            <div><h2>Supply & monetary policy</h2><p>Compare token issuance with recurring burns, then reconcile where outstanding VVV sits.</p></div>
            <div className="range-control" aria-label="Monetary policy time range">
              {(["1M", "3M", "6M", "1Y"] as const).map((item) => (
                <button key={item} className={window === item ? "active" : ""} onClick={() => setWindow(item)}
                  aria-pressed={window === item}>{item}</button>
              ))}
            </div>
          </div>

          <div className="policy-grid">
            <article className="panel chart-panel">
              <div className="panel-head">
                <div><span className="panel-kicker">VVV flow · thousands of tokens</span><h3>Emissions versus organic burns</h3><p>Bars use the same block-time window. Exceptional one-time burns are excluded.</p></div>
                <div className="legend"><span className="emission-key" /> Emissions <span className="burn-key" /> Burns</div>
              </div>
              <div className="flow-chart" role="img" aria-label="VVV emissions compared with organic burns">
                {policy.series.map((item) => (
                  <div className="chart-column" key={item.label}>
                    <div className="bars">
                      <span className="emission-bar" style={{ height: `${Math.max(18, (item.emissions / maxEmission) * 156)}px` }} />
                      <span className="burn-bar" style={{ height: `${Math.max(8, (item.burns / maxEmission) * 156)}px` }} />
                    </div>
                    <small>{item.label}</small>
                  </div>
                ))}
              </div>
              <div className="chart-footer"><span>{policy.period}</span><a href={dashboardSourceUrl} target="_blank" rel="noreferrer">View inputs ↗</a></div>
            </article>

            <article className="panel policy-summary">
              <div className="panel-kicker">Selected-window summary</div>
              <div className="summary-row primary"><span>Net issuance</span><strong>{policy.net}</strong><small>{policy.netPercent} of total supply</small></div>
              <div className="summary-row"><span>Gross emissions</span><strong>{policy.emissions}</strong><small>Tokens created before burns</small></div>
              <div className="summary-row"><span>Organic burns</span><strong>{policy.burns}</strong><small>Recurring supply removed</small></div>
              <div className="summary-row"><span>Burn coverage</span><strong>{policy.coverage}</strong><small>Burns ÷ emissions</small></div>
              <p className="panel-note">Positive net issuance means supply expanded over the selected period. Annualization magnifies short-window volatility.</p>
            </article>
          </div>

          <article className="panel data-panel">
            <div className="panel-head">
              <div><span className="panel-kicker">Capital map</span><h3>VVV supply composition</h3><p>An illustrative reconciliation of liquid, staked, DIEM-locked, and known controlled balances.</p></div>
              <Confidence kind="derived" />
            </div>
            <div className="supply-composition" aria-label="VVV supply composition">
              <span className="liquid" style={{ width: "46.5%" }} />
              <span className="staked" style={{ width: "30%" }} />
              <span className="locked" style={{ width: "10.5%" }} />
              <span className="controlled" style={{ width: "13%" }} />
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Category</th><th>VVV</th><th>% total</th><th>Liquidity interpretation</th><th>Confidence</th></tr></thead>
                <tbody>
                  <tr><td><i className="dot liquid-dot" />Liquid / other</td><td>37.5M</td><td>46.5%</td><td>Potentially transferable; includes unclassified balances</td><td>Medium</td></tr>
                  <tr><td><i className="dot staked-dot" />Staked, unlocked</td><td>24.5M</td><td>30.4%</td><td>Subject to staking withdrawal mechanics</td><td>High</td></tr>
                  <tr><td><i className="dot locked-dot" />Locked for DIEM</td><td>8.5M</td><td>10.5%</td><td>Committed behind outstanding DIEM</td><td>Medium</td></tr>
                  <tr><td><i className="dot controlled-dot" />Known controlled</td><td>10.1M</td><td>12.5%</td><td>Treasury, incentives, or vesting classification</td><td>Low</td></tr>
                </tbody>
              </table>
            </div>
            <p className="panel-note">Pending complete treasury, incentive, vesting, and proxy-address verification. Values may overlap if classifications are incomplete.</p>
          </article>
        </section>

        <section className="dashboard-section" id="diem">
          <div className="section-title-row">
            <div><h2>DIEM & tokenized inference</h2><p>Track how much daily AI capacity exists, what backs it, and what cannot be inferred from public data.</p></div>
            <Confidence kind="chain" href={baseScanContracts.diem} label="Open the DIEM contract on BaseScan" />
          </div>
          <div className="diem-grid">
            <article className="panel diem-position">
              <div className="panel-head"><div><span className="panel-kicker">Supply versus target</span><h3>37,180 / 38,000 DIEM</h3><p>The protocol is 820 DIEM below its current target.</p></div><strong className="big-percent">97.8%</strong></div>
              <div className="progress"><span style={{ width: "97.8%" }} /></div>
              <div className="metric-pairs">
                <div><span>Remaining to target</span><strong>820 DIEM</strong><small>$820/day additional maximum entitlement</small></div>
                <div><span>Current mint rate</span><strong>≈112 sVVV</strong><small>Required for one additional DIEM now</small></div>
                <div><span>sVVV locked</span><strong>≈8.6M</strong><small>Underlying stake committed behind DIEM</small></div>
                <div><span>Locked share</span><strong>26.1%</strong><small>Of total staked VVV</small></div>
              </div>
            </article>
            <article className="panel capacity-card">
              <span className="panel-kicker">Maximum service capacity</span>
              <div className="capacity-number">$37,180<small>/day</small></div>
              <div className="capacity-secondary">$13.57M per year</div>
              <p>Each DIEM entitles its holder to $1 of Venice API credits every day. Unused credits refresh rather than proving consumption.</p>
              <div className="callout"><strong>Capacity ≠ usage</strong><span>No public utilization rate is currently available.</span></div>
            </article>
            <article className="panel capacity-card">
              <span className="panel-kicker">Market-implied payback</span>
              <div className="capacity-number">3.75<small>years</small></div>
              <div className="capacity-secondary">$1,370 ÷ $365</div>
              <p>Illustrative time for maximum annual credits to equal the stated DIEM market price, assuming full daily use.</p>
              <div className="callout caution"><strong>Not a financial yield</strong><span>Depends on usage and uninterrupted Venice service.</span></div>
            </article>
          </div>
        </section>

        <section className="dashboard-section" id="signals">
          <div className="section-title-row">
            <div><h2>Business & revenue signals</h2><p>Separate directly visible transactions from mechanical purchase estimates and company-disclosed run rates.</p></div>
            <Confidence kind="derived" />
          </div>
          <div className="business-kpis">
            <article><span>API credit rule</span><strong>$5 / $100</strong><small>Burn per verified credit purchase</small><p>Mechanical purchase proxy: verified burn USD × 20.</p></article>
            <article><span>Subscription burns</span><strong>$2 / $5 / $10</strong><small>Pro / Pro+ / Max qualifying events</small><p>Counts events, not active subscribers or renewals.</p></article>
            <article><span>Company run rate</span><strong>$70M+</strong><small>Management disclosed · 1 Jul 2026</small><p>Annualized run rate, not audited trailing ARR.</p></article>
            <article><span>Public API usage</span><strong>Unknown</strong><small>No onchain utilization feed</small><p>Purchases and DIEM capacity do not reveal consumption.</p></article>
          </div>

          <div className="signals-grid">
            <article className="panel feed-panel">
              <div className="panel-head">
                <div><span className="panel-kicker">Programmatic burn feed</span><h3>Classified research events</h3><p>Example presentation for decoded Base events. Not a live or exhaustive feed yet.</p></div>
                <span className="status-pill warning">Research sample</span>
              </div>
              <div className="table-wrap">
                <table className="feed-table">
                  <thead><tr><th>UTC</th><th>Classification</th><th>Evidence</th><th>VVV burned</th><th>USD value</th></tr></thead>
                  <tbody>{burnFeed.map((item) => (
                    <tr key={`${item.time}-${item.type}`}><td>{item.time}</td><td>{item.type}</td><td>{item.detail}</td><td>{item.amount}</td><td>{item.value}</td></tr>
                  ))}</tbody>
                </table>
              </div>
              <a className="text-link" href="#methodology">Classification rules and limitations →</a>
            </article>
            <article className="panel observable-panel">
              <span className="panel-kicker">Observable business layer</span>
              <h3>What the chain can support</h3>
              <dl>
                <div><dt><b className="yes">✓</b>Credit purchases</dt><dd>Verified payment input or mechanical 5% burn conversion</dd></div>
                <div><dt><b className="yes">✓</b>Qualifying subscription events</dt><dd>Tier-aware programmatic burns after execution-path verification</dd></div>
                <div><dt><b className="partial">~</b>x402 USDC top-ups</dt><dd>Only after the receiver and transaction purpose are verified</dd></div>
                <div><dt><b className="no">×</b>ARR, churn, retention</dt><dd>Not publicly observable from Base transactions</dd></div>
                <div><dt><b className="no">×</b>Actual API consumption</dt><dd>Capacity and prepaid purchases are not usage telemetry</dd></div>
              </dl>
            </article>
          </div>
        </section>

        <section className="dashboard-section methodology" id="methodology">
          <div className="section-title-row">
            <div><h2>Methodology & assumption register</h2><p>Every estimate states what was observed, the formula applied, and what the result does not measure.</p></div>
            <div className="source-links"><a href={methodologySourceUrl} target="_blank" rel="noreferrer">Glossary ↗</a><a href={dashboardSourceUrl} target="_blank" rel="noreferrer">Source ↗</a></div>
          </div>
          <div className="confidence-key">
            <Confidence kind="chain" /><span>Direct contract state or decoded event</span>
            <Confidence kind="derived" /><span>Reproducible calculation from public inputs</span>
            <Confidence kind="disclosed" /><span>Dated public statement from Venice</span>
          </div>
          <div className="assumption-table table-wrap">
            <table>
              <thead><tr><th>Class</th><th>Metric</th><th>Method / formula</th><th>Does not measure</th></tr></thead>
              <tbody>
                <tr><td><span className="assumption-class observed">Observed</span></td><td>Burns & payment inputs</td><td>Decoded VVV burns, timestamps, and verified USDC swap inputs on Base</td><td>Revenue, customer type, usage, churn, or discretionary revenue share</td></tr>
                <tr><td><span className="assumption-class mechanical">Mechanical</span></td><td>API credit purchases</td><td><code>verified credit-burn USD × 20</code></td><td>Credits consumed, recognized revenue, recurring revenue, or ARR</td></tr>
                <tr><td><span className="assumption-class mechanical">Mechanical</span></td><td>Subscription events</td><td>Classify verified $2 / $5 / $10 tier-aware burns</td><td>Renewals, active subscribers, refunds, churn, or MRR</td></tr>
                <tr><td><span className="assumption-class modeled">Modeled</span></td><td>Revenue scenarios</td><td>Explicit gross-up, multiplier, churn, tier mix, and annualization inputs</td><td>Audited results; short-window pace × 365 is not ARR</td></tr>
                <tr><td><span className="assumption-class mechanical">Mechanical</span></td><td>Net issuance</td><td><code>VVV issued − VVV burned</code> over matching windows</td><td>A fixed USD deflation threshold; it changes with VVV price</td></tr>
                <tr><td><span className="assumption-class unknown">Unknown</span></td><td>Usage & recognition</td><td>No public source currently establishes these metrics</td><td>API consumption, unused balances, enterprise contracts, refunds, or accounting recognition</td></tr>
              </tbody>
            </table>
          </div>
          <button className="method-button" onClick={() => setMethodOpen(!methodOpen)} aria-expanded={methodOpen}>
            {methodOpen ? "Hide calculation notes" : "Show calculation notes"} <span>{methodOpen ? "−" : "+"}</span>
          </button>
          {methodOpen && <div className="method-detail">
            <p><strong>Burn coverage</strong> = recurring organic burns ÷ gross emissions over matching windows.</p>
            <p><strong>Activated capacity</strong> = DIEM eligible for API access × $1/day. It does not measure credits consumed.</p>
            <p><strong>Supply policy</strong> excludes exceptional airdrop burns from the headline run rate.</p>
            <p><strong>Deflation threshold</strong> must be expressed in VVV units. A dollar threshold such as ~$37M at ~$12.50/VVV is a price-sensitive conversion of roughly 3M VVV of annual emissions.</p>
          </div>}
        </section>
      </div>

      <footer>
        <div><strong>VVV Intelligence</strong><span>Independent Venice ecosystem research</span></div>
        <p>Historical research snapshot. Informational only, not investment advice. Not affiliated with Venice AI.</p>
        <div><a href={repositoryUrl} target="_blank" rel="noreferrer">Audit on GitHub ↗</a><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
