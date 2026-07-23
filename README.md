# VVV Intelligence

VVV Intelligence is an independent, read-only research website about the Venice
token economy on Base. It is designed to answer one question:

> Is activity in the Venice ecosystem removing enough VVV from circulation to
> offset token emissions, and what does DIEM represent in that system?

This repository is public evidence for the website, not a reusable app template.
The most useful place to start an audit is
[`app/page.tsx`](app/page.tsx), which contains the displayed snapshot values and
calculations.

## Important status

The current website is a **static research snapshot dated July 23, 2026**. Its
values are hard-coded in the source while the verified Base indexer is being
developed. They are not live readings, and this repository does not yet contain
the raw transactions or a reproducible data pipeline needed to independently
verify them.

For that reason:

- treat all displayed numbers as provisional research values;
- do not interpret an `Onchain` badge as proof that this repository currently
  fetches the value from Base;
- treat the programmatic burn feed as a labeled research sample, not a live feed;
- do not use the website as the sole basis for an investment decision.

The longer-term standard and intended verification rules are documented in
[`PRODUCT-SPEC.md`](PRODUCT-SPEC.md). The site should be considered fully
auditable only when the inputs, contract addresses, block ranges, transaction
classifications, and downloadable datasets described there are published.

## A short guide to VVV and DIEM

**VVV** is the Venice ecosystem token. New VVV entering supply is an emission;
VVV permanently removed from supply is a burn. If emissions exceed burns, total
supply grows and existing holders are diluted unless demand grows enough to
compensate.

**sVVV** represents VVV deposited in Venice's staking system. The dashboard does
not assume that one sVVV always equals one deposited VVV; that relationship must
be reconciled against the staking contract.

**DIEM** represents a perpetual daily entitlement to Venice API credits. It is
not a stablecoin, debt claim, or proof of revenue. Creating DIEM requires locking
sVVV, and DIEM used for API access can entitle its holder to up to $1 of credits
per DIEM per day. Entitlement is capacity—not evidence that the credits were
actually consumed.

## How to read the evidence badges

| Badge | Intended meaning | What it does not mean |
|---|---|---|
| `Onchain` | A direct contract value or decoded event | That the present static site fetched it live |
| `Derived` | A calculation that should be reproducible from public inputs | That every input has already been published here |
| `Disclosed` | A dated public statement from Venice | Independent onchain verification |

The current snapshot uses `Onchain` and `Derived` to describe the **type of
evidence the finished metric requires**. Until source records are published,
these badges should not be read as a completed verification trail.

## Metric glossary

### Headline metrics

| Metric | What it measures | Current calculation or interpretation |
|---|---|---|
| **Burn coverage** | The share of new VVV issuance offset by recurring burns | `organic burns ÷ gross emissions` over matching periods. Exceptional burns, including the 32.5M unclaimed-airdrop burn, are excluded from the headline rate. `100%` means burns equal emissions; below `100%` means supply is still expanding. |
| **VVV total supply** | VVV that exists at the snapshot block | Intended to come from the canonical VVV contract's `totalSupply()`, not a market-data provider. The adjacent annualized net issuance is a rate, not an amount already added to supply. |
| **VVV staked** | Underlying VVV deposited in the staking system | Must be reconciled with the staking contract and sVVV accounting. The percentage shown uses reported circulating supply as its denominator, which is not the same as total supply. |
| **DIEM supply** | DIEM currently created and outstanding | Compared with the stated current DIEM target. It is a count of capacity tokens, not dollars, revenue, or API usage. |
| **Capacity ceiling** | Maximum daily API credit entitlement represented by DIEM | `eligible DIEM × $1 per day`. It is a theoretical ceiling, not observed daily consumption. |

### Monetary policy

| Metric | Formula | How to interpret it |
|---|---|---|
| **Gross emissions** | VVV minted during the selected period | New token supply before any burns. It should be reconstructed from mint events and reconciled to changes in total supply. |
| **Organic burns** | Recurring programmatic and qualifying discretionary supply destruction | Excludes exceptional one-time burns so an unusual historical event does not make the ongoing burn rate look stronger. Transfers to a dead address should be tracked separately if they do not reduce `totalSupply()`. |
| **Net issuance** | `gross emissions − organic burns` | Positive values mean supply expanded during the comparison window; negative values would mean recurring burns exceeded emissions. |
| **Annualized net issuance** | Selected-period net issuance scaled to one year | A run-rate comparison, not a forecast. Short windows can exaggerate temporary activity. |
| **Net issuance as % of supply** | `annualized net issuance ÷ current total supply` | Approximate dilution rate if the selected run rate persisted and other conditions stayed constant. |

The `1M`, `3M`, and `6M` views annualize their selected windows. The `1Y` view
shows its trailing twelve-month result. Values in the bar chart are comparative
research series; the repository does not yet include their transaction-level
inputs.

### VVV capital map

The capital map reconciles total VVV into mutually exclusive illustrative
buckets:

| Bucket | Meaning |
|---|---|
| **Liquid / other** | Supply not assigned to one of the known staked, DIEM-locked, or controlled buckets under the current draft classification |
| **Staked, unlocked** | VVV in the staking system that is not also committed behind DIEM |
| **Locked for DIEM** | Underlying staked VVV committed to DIEM creation |
| **Known controlled** | Identified treasury, team, vesting, or other controlled balances |

`Liquid / other` does not guarantee that every token is freely tradable.
Likewise, `known controlled` is only as complete as the address-label registry.
The current composition is explicitly illustrative pending verification of all
treasury and vesting addresses.

### DIEM metrics

| Metric | Formula or definition | Main caveat |
|---|---|---|
| **DIEM target utilization** | `current DIEM supply ÷ current target supply` | The target and mint rules may be changeable; proximity to the target is not the same as market demand. |
| **Current mint rate** | sVVV required to create one additional DIEM at the current point on the mint curve | Historical DIEM may have been created at different rates, so this cannot be multiplied by total DIEM supply to reconstruct all locked sVVV. |
| **sVVV locked** | Underlying staking position committed behind DIEM | Must be read from verified locking-accounting state, not estimated solely from the current mint rate. |
| **Maximum daily credit entitlement** | `DIEM eligible for API access × $1` | Credits refresh daily. Unused credits do not prove usage, cash received, or recognized revenue. |
| **Annualized capacity** | `maximum daily entitlement × 365` | A theoretical service-capacity figure, not annual recurring revenue. |
| **Market-implied payback** | `DIEM market price ÷ $365 maximum annual credits per DIEM` | Assumes maximum credit use every day and uninterrupted service. It is not a financial yield or guaranteed payback. |

### Business signals

| Signal | What may be inferred | What may not be inferred |
|---|---|---|
| **Subscription-linked burn** | A new qualifying purchase event when the execution path and amount logic make classification deterministic | Active subscriber count, renewal, churn, refund status, or recognized revenue |
| **API-credit-linked burn** | A prepaid purchase proxy when the programmatic burn rule and payment path are verified | Actual inference usage or total Venice API revenue |
| **x402 USDC top-up** | An onchain payment after the receiving address and purpose are verified | The payer's eventual consumption or company-wide revenue |
| **Programmatic burn feed** | An example of how classified Base events will be displayed | A live or exhaustive transaction feed in the current version |

Ambiguous burns should remain `unclassified`. A similar dollar amount alone is
not enough evidence to assign a subscription tier or purchase type.

## Assumption register

Dashboard outputs must identify their evidence class and display the material
assumption beside the number:

| Class | Permitted interpretation | Required caveat |
|---|---|---|
| **Observed** | Direct Base contract state, decoded events, VVV burned, transaction time, or verified USDC swap input | A burn does not by itself identify revenue, customer type, usage, or the revenue share used for discretionary buybacks. |
| **Mechanical** | A reproducible transformation using a published rule | Show the rule, inputs, period, and units. The API-credit rule is `verified burn USD × 20` because $5 is burned per $100 purchased. This estimates prepaid purchases or billings, not usage, recognized revenue, recurring revenue, or ARR. |
| **Modeled** | An analyst scenario using a gross-up, multiplier, churn rate, tier mix, or annualization | Display every input beside the output and never present the result as an onchain fact. A short-window pace multiplied by 365 is an annualized pace, not ARR. |
| **Disclosed** | A dated statement from Venice or management | Preserve the speaker, date, and exact metric definition. The reported $70M+ annualized run rate is not audited trailing revenue. |
| **Unknown** | Information that cannot currently be established from public data | Actual API consumption, unused credits, renewals, active subscriptions, churn, refunds, enterprise contracts, offchain payments, and accounting recognition remain unobservable. |

Subscription burns of $2, $5, and $10 may count qualifying tier events after the
execution path is verified. They must not be labeled renewals or MRR until the
apparent discrepancy between public descriptions of “new subscriptions” and
“every payment” is resolved.

Token deflation is measured in VVV units over matched time windows:
`VVV issued − VVV burned`. Dollar burn thresholds are price-dependent. For
example, a claim that VVV becomes deflationary at approximately $37 million
when VVV trades near $12.50 is mechanically equivalent to roughly
`3 million VVV annual emissions × $12.50`; it is a point-in-time conversion,
not a fixed protocol threshold.

## What an independent audit should verify

1. Identify the canonical VVV, sVVV, DIEM, staking, locking, and API-access
   contracts, including proxies and current implementations.
2. Record the finalized Base block used for each snapshot.
3. Reproduce supply from contract state and reconcile mint and burn events.
4. Publish every address excluded from liquid supply and the reason for exclusion.
5. Reconstruct locked VVV from historical contract accounting rather than the
   latest DIEM mint rate.
6. Link every classified purchase or burn to its Base transaction and store the
   classification evidence.
7. Archive market-price inputs with provider and timestamp.
8. Confirm that chart periods use identical block-time windows for emissions and
   burns.
9. Retain unknown events as `unclassified` and surface stale or failed sources
   instead of substituting zero.

## Repository map

| Path | Purpose |
|---|---|
| `app/page.tsx` | Dashboard copy, snapshot values, formulas, and interactions |
| `app/globals.css` | Visual system and responsive layout |
| `app/layout.tsx` | Page metadata and social-preview configuration |
| `PRODUCT-SPEC.md` | Intended data architecture, definitions, and auditability acceptance criteria |
| `tests/dashboard-source.test.mjs` | Checks that critical caveats and methodology remain visible in source and documentation |

Hosting configuration is retained because it serves the public website. The
repository intentionally contains no wallet connection, trading, authentication,
database example, or deployment tutorial.

## Limitations and independence

VVV Intelligence is informational, not investment advice. It is independent and
is not affiliated with or endorsed by Venice AI.

The dashboard cannot currently establish Venice's total revenue, ARR, churn,
active subscriptions, or actual DIEM credit consumption. Any future metric that
depends on a company disclosure or third-party proxy should show its date and
source separately from onchain facts.
