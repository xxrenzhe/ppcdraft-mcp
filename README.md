# PPCDraft MCP — Draft-First Google Search Ads Server for AI Agents

[![Website](https://img.shields.io/badge/Website-ppcdraft.com-059669?style=flat-square)](https://ppcdraft.com)
[![License](https://img.shields.io/badge/License-Apache--2.0-blue?style=flat-square)](./LICENSE)
[![Node](https://img.shields.io/badge/Node-%3E%3D20-339933?style=flat-square)](https://nodejs.org)
[![Transport](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-0f172a?style=flat-square)](https://ppcdraft.com/docs)
[![Glama MCP Server](https://glama.ai/mcp/servers/@xxrenzhe/ppcdraft-mcp/badge)](https://glama.ai/mcp/servers/@xxrenzhe/ppcdraft-mcp)

Run **Google Search Ads** from **Claude Desktop, ChatGPT, Cursor, Claude Code, Codex, and OpenClaw** — with unlimited read-only audits and a strict **Draft-First approval wall** so an LLM can never accidentally burn your ad budget.

### Browse & Test on Glama

You can browse this server's tools, inspect its quality score on [Glama MCP Servers](https://glama.ai/mcp/servers/@xxrenzhe/ppcdraft-mcp), and test requests online using [Glama MCP Inspector](https://glama.ai/mcp/inspector).

---

## Why PPCDraft MCP?

| Feature | PPCDraft MCP | Typical Google Ads MCPs |
|---|---|---|
| **Draft-First Safety Wall** | Every campaign starts `PAUSED`; every negative/bid/budget edit waits in the visual [Draft Approval Queue](https://ppcdraft.com/drafts) | Direct live mutations or raw GAQL write access |
| **Read-Only MCP Queries** | **Unlimited** (fair use) — zero tool-call anxiety | Metered 150–500 tool calls/month |
| **Google Ads Connection** | Google Ads API v25 (no Developer Token) **OR** 15-line Zero-OAuth MCC Script | Complex GCP + Developer Token approval |
| **Revenue / Affiliate Attribution** | Built-in Universal S2S Postback (ClickBank, MaxBounty, Impact, RedTrack, Voluum, Shopify) | Ad-platform clicks only |
| **Pricing** | Flat-rate passes, annual plans, and Founding Lifetime seats — **$0 % of ad spend, $0/seat** | % of ad spend or per-seat pricing |

---

## Quickstart (2 Minutes)

1. Generate your `ppcd_...` API key at **[ppcdraft.com/mcp](https://ppcdraft.com/mcp)**.
2. Connect using your preferred AI client below:

### Option A — Remote Streamable HTTP (Claude, ChatGPT, n8n, OpenClaw)

- **Server URL:** `https://ppcdraft.com/api/mcp`
- **Authorization Header:** `Bearer ppcd_your_api_key_here`

### Option B — Claude Desktop / Cursor (`stdio` bridge, zero dependencies)

```json
{
  "mcpServers": {
    "ppcdraft": {
      "command": "npx",
      "args": ["-y", "ppcdraft-mcp"],
      "env": {
        "PPCDRAFT_API_KEY": "ppcd_your_api_key_here"
      }
    }
  }
}
```

### Option C — Claude Code CLI

```bash
claude mcp add ppcdraft --transport http https://ppcdraft.com/api/mcp \
  --header "Authorization: Bearer ppcd_your_api_key_here"
```

### Option D — Run directly from GitHub (even before npm install)

```bash
PPCDRAFT_API_KEY=ppcd_your_api_key_here node bin/ppcdraft-mcp.mjs
```

---

## Curated Tools (8)

Every tool carries explicit MCP annotations (`readOnlyHint` / `destructiveHint`) so AI clients know what is safe to run automatically vs. what requires human review:

| Tool | Mode | Description |
|---|---|---|
| `list_ad_accounts` | `read-only` | List connected Google Ads accounts and sync status under your workspace |
| `get_campaign_performance` | `read-only` | Fetch impressions, clicks, spend, CPC, conversions, and ROAS by date range |
| `audit_wasted_spend` | `read-only` | Scan zero-conversion search terms above your spend threshold and estimate monthly savings |
| `draft_search_campaign_from_url` | `draft · PAUSED` | Crawl any landing URL and draft a compliant RSA Search campaign (15 headlines, 4 descriptions, structured keywords) |
| `draft_negative_keywords` | `draft` | Queue `[exact]` / `"phrase"` negative keyword additions for human approval |
| `draft_bid_or_budget_change` | `draft` | Propose daily budget or Max CPC changes with guardrails in the Draft Approval Queue |
| `list_pending_drafts` | `read-only` | Inspect queued drafts awaiting human approval at `ppcdraft.com/drafts` |
| `get_profit_and_roas` | `read-only` | Reconcile Google Ads spend against real S2S postback revenue/commissions |

---

## Free Browser-Only Google Ads Tools (No Signup Required)

All 4 utilities run 100% client-side in your browser — your CSV data never leaves your machine:

- **[Wasted Spend CSV Auditor](https://ppcdraft.com/tools/wasted-spend-auditor)** — Drop a Google Ads Search Terms CSV export and copy formatted `[exact]` / `"phrase"` negatives in 1 click.
- **[MCC Script Generator](https://ppcdraft.com/tools/mcc-script-generator)** — Ready-to-paste budget circuit-breaker, zero-conversion alert, and 404 landing page checker MCC scripts.
- **[RSA Character Checker](https://ppcdraft.com/tools/rsa-character-checker)** — Live 30/90-character Responsive Search Ad headline & description validator.
- **[Break-Even CPC Calculator](https://ppcdraft.com/tools/breakeven-cpc-calculator)** — Compute exact Max CPC bids from payout/AOV, conversion rate, and target margin.

---

## Links & Documentation

- **Website:** [https://ppcdraft.com](https://ppcdraft.com)
- **Pricing (Flat-Rate & Founding Lifetime):** [https://ppcdraft.com/pricing](https://ppcdraft.com/pricing)
- **MCP & MCC Docs:** [https://ppcdraft.com/docs](https://ppcdraft.com/docs)
- **Comparisons:** [PPCDraft vs Adspirer](https://ppcdraft.com/compare/ppcdraft-vs-adspirer) · [PPCDraft vs AdKit](https://ppcdraft.com/compare/ppcdraft-vs-adkit) · [PPCDraft vs Optmyzr](https://ppcdraft.com/compare/ppcdraft-vs-optmyzr)
- **Support:** `support@ppcdraft.com`
