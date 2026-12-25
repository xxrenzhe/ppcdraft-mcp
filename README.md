# PPCDraft: a Google Ads MCP server that drafts, and you apply

Ask your AI assistant about your Google Search ads, and let it prepare the changes. **Nothing changes in Google Ads until you press Apply** on [ppcdraft.com](https://ppcdraft.com).

PPCDraft also checks your accounts every night, and mails you when something is wrong. It is made for freelancers and agencies that look after several Google Ads accounts.

![PPCDraft](./ppcdraft.png)

```
https://ppcdraft.com/mcp
```

Streamable HTTP, sign-in with OAuth. No API key and nothing to install.

[See a sample account](https://ppcdraft.com/sample) · [Pricing](https://ppcdraft.com/pricing) · [Help](https://ppcdraft.com/help) · [How it decides](https://ppcdraft.com/how-it-decides)

## Start

1. Sign in at [ppcdraft.com](https://ppcdraft.com) and connect the Google login that opens your Google Ads accounts.
2. Choose the accounts that PPCDraft may read, or open every account under a manager account at once. Your assistant reads no others.
3. Add `https://ppcdraft.com/mcp` to your assistant, as below, and sign in.
4. Ask: **"Which of my Google Ads accounts need me today?"**

## Add it to your assistant

The steps come from the makers' own pages, read on December 24, 2026. We have not confirmed them ourselves yet. If one does not fit any more, [open an issue](https://github.com/xxrenzhe/ppcdraft-mcp/issues).

**Claude** ([maker's page](https://claude.com/docs/connectors/custom/add-unlisted))

Open Customize, then Connectors. Press Add, then Add custom connector, and paste the address. Press Add, then Connect, and sign in. On Team and Enterprise an owner adds it first.

**ChatGPT**, on the web ([maker's page](https://help.openai.com/en/articles/12584461))

Open [Plugins](https://chatgpt.com/plugins). Press +, then Add custom MCP server. Name it `ppcdraft` and paste the address. Choose OAuth, tick the warning, and press Create as a plugin. Then press Connect and sign in.

**Claude Code** ([maker's page](https://code.claude.com/docs/en/mcp))

```bash
claude mcp add --transport http --scope user ppcdraft https://ppcdraft.com/mcp
claude mcp login ppcdraft
```

**Codex** ([maker's page](https://learn.chatgpt.com/docs/extend/mcp))

```bash
codex mcp add ppcdraft --url https://ppcdraft.com/mcp
codex mcp login ppcdraft
```

**Gemini CLI** ([maker's page](https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md))

```bash
gemini mcp add --transport http --scope user ppcdraft https://ppcdraft.com/mcp
```

Then type `/mcp auth ppcdraft` in Gemini CLI.

**Grok Build**, formerly Cursor ([maker's page](https://docs.grok.com/build/agents-window/mcp))

```bash
grok mcp add --transport http ppcdraft https://ppcdraft.com/mcp
```

Then open `/mcps` in Grok and press `i` to sign in.

**OpenClaw** ([maker's page](https://docs.openclaw.ai/cli/mcp/registry))

```bash
openclaw mcp add ppcdraft --url https://ppcdraft.com/mcp --transport streamable-http --auth oauth --no-probe
openclaw mcp login ppcdraft
```

**Another app**

Add a remote MCP server and paste the address. Some apps call it a custom connector. If it asks, choose Streamable HTTP and OAuth. When you are signed in, the Assistants page of PPCDraft has steps for more apps, such as Gemini, Perplexity, Grok, Manus and Devin Desktop.

## What you can ask

- Does any client go over budget this month?
- This client got no leads since last week. What happened?
- Which searches cost money and bring nothing?
- Would the negative keyword "free" have cost us any leads?
- Do the ads still promise things that the website no longer says?
- The client wrote: block "school" and switch tablets off. Is she right?
- What did Google change in this account by itself?
- Write a better ad for this page, and only claim what the page says.

## The tools

34 tools. None of them can apply a change, put one back, send anything or pay. A person does that on the website.

<details>
<summary><b>Look and check</b> (21)</summary>

| Tool | What it does |
|---|---|
| `list_google_ads_accounts` | The accounts you opened, with their goals and limits |
| `list_google_ads_problems` | Which accounts need somebody today, and why |
| `get_google_ads_problem` | One problem step by step: where it breaks and the likely cause |
| `get_google_ads_overview` | Cost, clicks, conversions and ROAS, against the days before |
| `get_google_ads_report` | Campaigns, keywords, search terms, ads, places, hours, devices, recent changes |
| `check_google_ads_account` | An audit of one account |
| `check_google_ads_month` | Where the month ends, and what a day may cost to stay in budget |
| `check_google_ads_ads` | Whether each landing page still says what its ad says |
| `test_google_ads_negative_keywords` | What a negative keyword would have blocked, with its cost and conversions |
| `check_google_ads_advice` | Tests advice from a client, an audit or a Google rep on your own numbers, and saves the answer |
| `list_google_ads_advice` | Advice that was checked before, and Google's own recommendations |
| `get_google_ads_results` | What came of earlier changes |
| `get_google_ads_keyword_volumes` | How often keywords are searched and what a click may cost, from Google Keyword Planner |
| `get_google_ads_keyword_ideas` | Keywords the account does not have yet, from Google Keyword Planner |
| `find_google_ads_places` | Cities, states and other places, for drafts |
| `read_landing_page` | The text of a web page |
| `list_google_ads_changes` | What was drafted, applied, put back or dismissed, and by whom |
| `get_google_ads_change` | One draft or change in full |
| `list_client_reports` | The monthly client reports and how each stands |
| `get_client_report` | One client report |
| `save_google_ads_ad_quotes` | Remembers which sentence of a page proves a line of an ad |

</details>

<details>
<summary><b>Draft</b> (13)</summary>

| Tool | What it does |
|---|---|
| `draft_google_ads_negative_keywords` | Negative keywords, also whole lists |
| `draft_google_ads_budget` | A daily budget |
| `draft_google_ads_bid` | A bid |
| `draft_google_ads_target` | A target cost per conversion or ROAS |
| `draft_google_ads_status` | A pause or a restart |
| `draft_google_ads_keywords` | New keywords |
| `draft_google_ads_ad` | An ad |
| `draft_google_ads_campaign` | A Search campaign. It starts paused |
| `draft_google_ads_settings` | Places, hours, devices, landing pages, bidding, and what Google may change by itself |
| `draft_google_ads_assets` | Links, facts and a phone number below the ads |
| `set_google_ads_goals` | Asks for another goal. A person confirms it |
| `write_client_report` | Other words for a report that nobody sent yet |
| `dismiss_google_ads_change` | Dismisses a draft |

</details>

## How a change goes live

1. Your assistant saves a draft and gives you its link.
2. The page shows before, after, and what your own numbers say to each line.
3. You tick the lines you want and press Apply. If somebody changed the same thing since, nothing is applied.
4. PPCDraft reads Google Ads again to see that the change is there.

Most changes go back with one press. A new campaign starts paused, and you remove it in Google Ads. A draft can be applied for 7 days.

## What it does not do

- Search campaigns only. It does not change Performance Max, Shopping, Display or video campaigns.
- It sees only the conversions that Google Ads counts.
- Google limits what PPCDraft may read in a day. When that runs out, an account waits, and its page says so.
- Google has not verified the app yet, so it shows a warning when you connect Google Ads, and limits how many people can.
- It is new: it opened on December 24, 2026. Read each draft before you press Apply.

## Price

One Google Ads account is free, with no time limit and no card. Up to 25 accounts cost $99 a month, for your whole team, and you get all your money back within 30 days of your first payment. [All sizes](https://ppcdraft.com/pricing)

The AI is not included: you use the assistant you already have.

## This repository

It holds the setup steps and [`server.json`](./server.json), the description of the server for MCP directories. The code of PPCDraft itself is not here. What is here is under the [Apache License 2.0](./LICENSE).

The earlier version 1, with an API key and a command to run on your computer, no longer works. Use the address above.

Questions: support@ppcdraft.com · [Privacy](https://ppcdraft.com/privacy) · [Terms](https://ppcdraft.com/terms)

PPCDraft is an independent product, not made by Google. Google Ads is a trademark of Google LLC.
