# Venice VVV Investor Dashboard — Product Specification

**Status:** Draft for implementation  
**Working name:** Venice VVV Dashboard  
**Potential domain:** `venicevvv.com`  
**Audience:** Current and prospective investors in VVV and the Venice token ecosystem  
**Primary network:** Base mainnet  
**Initial release:** Public, read-only website

## 1. Product thesis

Venice publishes unusually rich token activity on Base, but investors cannot easily determine whether Venice's growth is producing durable value for VVV. Existing dashboards emphasize token price, staking yield, or isolated burn totals without reconciling emissions, burns, locked supply, DIEM capacity, and business-linked onchain activity.

The product will answer one central question:

> Is growth in the Venice ecosystem creating enough persistent demand and supply reduction to offset VVV dilution, and how mechanical is that value capture?

The site must distinguish contract-level facts from calculated metrics, company disclosures, and experimental proxies. It must never present API credit purchases as recognized revenue or DIEM credit capacity as actual inference consumption.

## 2. Goals

1. Give an investor an accurate overview of VVV monetary policy and capital commitment in under two minutes.
2. Reconcile VVV emissions and burns with an auditable methodology and direct Base transaction links.
3. Show how much VVV is staked and locked for DIEM without conflating those categories with circulating supply.
4. Measure DIEM creation, destruction, market activity, and activated daily credit capacity.
5. Surface the portion of Venice business activity that is observable onchain while clearly explaining what remains unknowable.
6. Make every material metric reproducible through a methodology page, source label, update time, and downloadable data.

## 3. Non-goals for v1

- **No token trading or wallet connection.** The first release is an analytics product, not a DeFi application.
- **No price predictions.** The site may show scenarios, but it will not publish target prices or a forecasted “date to deflation.”
- **No claim to measure Venice's total revenue or ARR.** Onchain purchases and top-ups are partial business signals, not GAAP revenue.
- **No inference-consumption estimate presented as fact.** DIEM staking measures activated capacity, not credits consumed.
- **No dependency on a community dashboard as production ground truth.** VeniceStats and Dune may be used for comparison and prototyping only.
- **No block-by-block streaming.** Hourly ingestion and daily reconciliations are sufficient for an investor product.

## 4. Personas and core user stories

### VVV holder

- As a VVV holder, I want to see emissions and organic burns over the same period so that I understand whether my ownership is being diluted.
- As a holder, I want one-time, programmatic, and discretionary burns separated so that a historical airdrop burn does not distort the current trend.
- As a holder, I want to see how much VVV is staked and locked for DIEM so that I can assess liquid supply and capital commitment.

### Prospective investor

- As a prospective investor, I want a concise explanation of VVV and DIEM so that I do not mistake DIEM for debt or a stablecoin.
- As an investor, I want to know which metrics are directly verified, derived, disclosed, or estimated so that I can judge their reliability.
- As an investor, I want to understand what management or privileged contract owners can change so that I can assess policy risk.

### Analyst

- As an analyst, I want transaction-level drill-down and downloadable data so that I can reproduce the dashboard's calculations.
- As an analyst, I want historical values and methodology versioning so that metric definitions do not silently change.

## 5. Information architecture

### 5.1 Overview

The homepage answers the principal investor questions in this order:

1. **VVV net issuance**
   - Current total supply
   - Trailing 30-day emissions
   - Trailing 30-day organic burns
   - Net issuance
   - Burn coverage ratio
2. **Capital commitment**
   - VVV staked
   - VVV locked behind DIEM
   - Liquid/unencumbered supply under the site's published definition
3. **DIEM economy**
   - DIEM total supply
   - DIEM minted and burned over 30 days
   - DIEM staked for API access
   - Activated daily credit capacity
4. **Observable business activity**
   - Burn-implied new subscription events
   - Onchain-implied API credit purchases
   - x402/USDC top-ups, if attribution is verified
5. **Market health**
   - VVV and DIEM prices
   - DEX liquidity and volume
   - Concentration and treasury exposure

Every card includes an update timestamp, confidence badge, definition tooltip, and link to its methodology.

### 5.2 Supply & Burns

- Historical total supply
- Gross emissions
- Burns, separated into:
  - one-time airdrop/team burns
  - programmatic subscription-linked burns
  - programmatic API-credit-linked burns
  - discretionary buybacks and burns
  - unclassified burns
- Net issuance: emissions minus all burns
- Organic net issuance: emissions minus recurring/programmatic/discretionary burns, excluding exceptional burns
- Burn coverage ratio:

  `organic burns / gross emissions`

- 30-, 90-, and 365-day annualized rates
- Scenario table showing the burn rate required to offset current emissions
- Transaction-level burn feed with classification and evidence

### 5.3 Staking & Ownership

- VVV deposited in the staking contract
- sVVV supply and exchange/reconciliation relationship
- VVV locked to mint DIEM
- Remaining staked VVV not locked for DIEM
- Published supply reconciliation:
  - ERC-20 total supply
  - burned
  - treasury/controlled
  - contract-locked
  - liquid/unencumbered under the site's definition
- Top-holder concentration with known system contracts, treasury, pools, and burn addresses labeled
- Emission APR, clearly separated from total-return or real-yield claims

### 5.4 DIEM

- Total supply and target supply
- Mint-rate curve and current position
- DIEM mint and burn velocity
- sVVV locked per DIEM
- DIEM deposited in the API-access staking contract
- Activated credit capacity:

  `DIEM staked for access × $1 per day`

- DIEM liquid supply and DEX liquidity
- Market-implied simple payback:

  `DIEM market price / $365 annual maximum credit capacity`

This is labeled a maximum-capacity payback period, not a financial yield, because its value depends on actual credit use and Venice service continuity.

### 5.5 Business Signals

- Burn-implied new subscription events by tier, when classification is deterministic
- Onchain-implied API credit purchases:

  `verified programmatic API-credit burn USD value × 20`

- Verified x402/top-up USDC inflows
- Company-disclosed user, call, token-volume, and revenue figures shown as dated point disclosures
- Optional public web-traffic and OpenRouter series labeled as third-party proxies

Prominent caveat:

> These metrics measure observable purchases, deposits, or company disclosures. They do not measure total Venice revenue, active subscriptions, churn, or actual DIEM credit consumption.

### 5.6 Risk & Control

- Upgradeability and proxy status of core contracts
- Contract owner/admin and multisig threshold where identifiable
- Parameters that privileged parties may change
- Treasury and team concentration
- Known vesting/unlock schedule
- DEX liquidity relative to large holders and DIEM-linked leverage
- Data-quality and source-health status

### 5.7 Methodology

- Contract registry with addresses, ABI sources, proxy implementations, and first indexed blocks
- Metric definitions and formulas
- Classification rules
- Source hierarchy
- Known limitations
- Methodology changelog
- CSV/JSON download links

## 6. Data confidence system

Every metric receives one of four labels:

| Label | Meaning | Example |
|---|---|---|
| Onchain | Direct contract state or decoded event | VVV `totalSupply()` |
| Derived | Reproducible calculation from onchain inputs | Burn coverage ratio |
| Disclosed | Dated statement from Venice | Monthly tokens processed |
| Proxy | Third-party or model-based estimate | Website traffic |

Experimental metrics must additionally display an “Experimental” warning. Metrics without a recent successful update show “Stale” and retain their last verified timestamp.

## 7. Metric definitions

### VVV total supply

Read from the canonical VVV contract at a finalized Base block. Do not substitute a market-data provider's supply.

### VVV circulating/liquid supply

Do not publish a single unexplained “circulating supply.” Publish the components and a site-defined liquid/unencumbered figure. The methodology must name every excluded address and explain why it is excluded.

### Gross emissions

Calculate VVV minted during a period from mint events or transfers from the zero address, reconciled against changes in `totalSupply()`. Emission attribution must identify the distributor or recipient contract.

### Burns

Count supply-destroying transactions according to the VVV contract's actual burn implementation. Transfers to a dead address are tracked separately if they do not reduce `totalSupply()`.

### Burn classification

Classify only when sender, execution path, emitted events, amount logic, or official metadata makes the category deterministic. Otherwise label the transaction `unclassified`; never force classification based only on a similar USD amount.

### Burn coverage

Use organic burns divided by gross emissions over matching block-time windows. Exclude exceptional airdrop/team burns from the headline rate.

### VVV staked

Use underlying VVV held by the verified staking system, reconciled with sVVV accounting. Do not assume `sVVV.totalSupply()` equals deposited VVV until the contract behavior is verified.

### VVV locked for DIEM

Use the verified DIEM minting/locking contract's underlying sVVV balance or accounting state. Do not estimate this only from DIEM supply and the current mint rate because historical DIEM was minted at different rates.

### DIEM activated capacity

Use DIEM deposited in the verified API-access staking contract. This measures maximum daily credit entitlement, not actual usage.

### Onchain-implied purchases

Use the actual USDC input or contract-defined USD amount where possible. If calculated from VVV at execution, document the pricing source and slippage treatment. Label results as purchases/billings, not revenue.

## 8. Functional requirements

### P0 — required to launch

- Public responsive website supporting current desktop and mobile browsers.
- Overview, Supply & Burns, Staking, DIEM, and Methodology pages.
- Hourly display-data refresh and daily full reconciliation.
- Historical backfill from each contract's deployment/start block.
- Direct links from classified events to Base block-explorer transactions.
- Confidence labels, update timestamps, and definitions on every material metric.
- Charts support 30-day, 90-day, one-year, and all-time windows where history exists.
- CSV export for daily supply, emissions, burns, staking, and DIEM series.
- Graceful stale/error states; the site must not silently replace failed values with zero.
- Automated tests for metric formulas and transaction classification.
- Mobile performance target: LCP under 2.5 seconds at the 75th percentile after launch.

### P1 — fast follow

- Business Signals page once burn categories and payment addresses are verified.
- Risk & Control page with admin/proxy and treasury analysis.
- Address labeling and holder concentration.
- Email or RSS alert for major burns, emission-policy changes, or contract upgrades.
- Shareable chart URLs and downloadable PNGs.
- Secondary DIEM capacity-market data after source reliability is established.

### P2 — future

- Verified wstDIEM/Morpho exposure and liquidation-risk simulation.
- User-created watchlists and alerts.
- Public API.
- Embeddable widgets.
- Additional Venice ecosystem protocols.
- Localization.

## 9. Technical architecture

### Application

- **Framework:** Next.js App Router with TypeScript
- **UI:** Tailwind CSS plus a small accessible component layer
- **Charts:** Apache ECharts or Recharts; prefer ECharts if dense financial charts become central
- **Chain client:** viem
- **Database access:** Drizzle ORM
- **Validation:** Zod
- **Testing:** Vitest for calculations, Playwright for critical page flows

### Data pipeline

1. A worker reads finalized Base logs in bounded block ranges.
2. Raw blocks, transactions, and decoded events are written idempotently to Postgres.
3. Classification jobs attach evidence-backed categories without mutating raw data.
4. Daily and hourly aggregates are generated from raw records.
5. The website reads aggregates from server-side routes and caches public responses.
6. A daily reconciliation compares contract state with event-derived totals and raises a data-health error on mismatch.

The ingestion cursor must advance only after a successful database transaction. Unique constraints on chain ID, transaction hash, and log index prevent duplicate events.

### Infrastructure

- **Source control and CI:** GitHub
- **Web hosting and preview deployments:** Vercel
- **Database:** managed Postgres, preferably Neon
- **Base access:** a dedicated RPC provider for production, with Base public RPC as a development/failover source
- **Market data:** CoinGecko and GeckoTerminal initially
- **Monitoring:** Sentry plus a data-health table surfaced in an internal status endpoint
- **Analytics:** privacy-friendly Plausible or Vercel Web Analytics

For the first free prototype, ingestion may run daily through Vercel Hobby cron. Hourly production updates require Vercel Pro or a separate scheduled worker. The preferred production setup is a small dedicated worker service if backfills or log processing exceed serverless duration limits.

## 10. Data model outline

- `contracts`: canonical addresses, roles, ABI version, proxy metadata
- `blocks`: number, hash, timestamp, finalized status
- `raw_logs`: immutable Base logs
- `token_events`: normalized mint, burn, transfer, stake, lock, mint-DIEM, burn-DIEM events
- `burn_events`: classification, USD basis, evidence, confidence
- `address_labels`: system, treasury, pool, vesting, burn, external
- `market_snapshots`: price, liquidity, volume, source
- `daily_metrics`: versioned daily aggregates
- `disclosures`: dated company statements and sources
- `sync_state`: per-source cursor and health
- `methodology_versions`: formula and classification revisions

## 11. Acceptance criteria

- Given a VVV mint or burn transaction, when the indexer processes its finalized block, then the raw event appears once and only once.
- Given an unrecognized burn execution path, when classification runs, then it remains `unclassified` rather than receiving a guessed category.
- Given Base RPC or a market-data API failure, when a page loads, then it shows the last verified value and stale timestamp rather than zero.
- Given a user views net issuance, when they open the definition, then they can see the exact period, formula, included burn categories, and source blocks.
- Given a user views DIEM activated capacity, then the page explicitly states that this is capacity and not actual API usage.
- Given an aggregate does not reconcile to contract state within the configured tolerance, then publication of the affected current-period value is flagged and a monitoring event is created.
- Given any headline metric, the user can navigate to a methodology entry and download its underlying daily series.

## 12. Success metrics

### Data quality

- 100% of headline metrics have a definition, source label, and update timestamp.
- More than 99% of scheduled sync windows complete successfully over 30 days.
- Zero unresolved supply-reconciliation discrepancies at launch.
- All classified business-linked burns have stored classification evidence.

### Product

- At least 40% of visitors interact with a chart or methodology tooltip.
- At least 15% of returning visitors revisit within 30 days.
- At least 5 independent analysts link to or cite a dashboard chart within 90 days.
- Median visitor can identify whether trailing burns offset trailing emissions in under two minutes during usability testing.

## 13. Launch phases

### Phase 0 — verification

- Build the complete contract and address registry.
- Verify ABIs, event semantics, ownership, proxies, and relevant deployment blocks.
- Reconcile historical VVV and DIEM totals independently against official and community dashboards.
- Determine which burn categories are provably classifiable.

### Phase 1 — credible MVP

- Launch Overview, Supply & Burns, Staking, DIEM, and Methodology.
- Use Base as ground truth and external APIs only for market data.
- Refresh hourly if production scheduling is available; otherwise show an explicit daily cadence.

### Phase 2 — business and risk layer

- Add programmatic burn-derived purchase signals.
- Add verified x402/top-up flows.
- Add treasury, admin-control, concentration, and liquidity risk.

### Phase 3 — ecosystem intelligence

- Add capacity resale, lending, wrapped DIEM, alerts, and public API only after their contracts and data quality are independently verified.

## 14. Open questions

### Blocking before data implementation

- What are the verified addresses and ABIs for DIEM minting/locking, DIEM API-access staking, emissions, burns, treasury, and vesting?
- Does the sVVV accounting ratio remain 1:1, and can sVVV be transferred freely?
- Which burn classifications are encoded onchain versus supplied only by Venice's offchain tracker?
- What is the authoritative implementation of VVV burning: supply reduction, dead-address transfer, or both?

### Non-blocking

- Final product name and domain.
- Whether initial charts use a dark financial-terminal aesthetic or a lighter research-publication aesthetic.
- Whether the source code and data API should be public.
- Whether hourly updates justify Vercel Pro at launch.

## 15. Domain and branding requirements

- The site must be clearly labeled as independent and unofficial unless Venice formally authorizes otherwise.
- Avoid using Venice trademarks or visual identity in a way that implies endorsement.
- Include a footer disclaimer that the dashboard is informational and not investment advice.
- Configure the production domain only after a working preview has passed data reconciliation and mobile review.
- Preserve the Vercel preview URL as a staging environment after the custom domain is attached.
