#!/usr/bin/env node
/**
 * PPCDraft MCP stdio-to-Streamable-HTTP bridge.
 * Zero external dependencies (Node 20+ native fetch).
 *
 * Usage:
 *   PPCDRAFT_API_KEY=ppcd_... npx -y ppcdraft-mcp
 */

import { createInterface } from 'node:readline'

const endpoint = process.env.PPCDRAFT_MCP_URL || 'https://ppcdraft.com/api/mcp'
const apiKey = process.env.PPCDRAFT_API_KEY || ''

if (!apiKey) {
  process.stderr.write('[ppcdraft-mcp] Missing PPCDRAFT_API_KEY environment variable. Get yours at https://ppcdraft.com/mcp\n')
  process.exit(1)
}

const rl = createInterface({ input: process.stdin, crlfDelay: Infinity })

rl.on('line', async line => {
  const trimmed = line.trim()
  if (!trimmed) return

  let parsed
  try {
    parsed = JSON.parse(trimmed)
  } catch {
    process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n')
    return
  }

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(parsed),
    })
    const text = await res.text()
    if (parsed.id !== undefined) {
      process.stdout.write(text.trim() + '\n')
    }
  } catch (error) {
    if (parsed.id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: parsed.id,
          error: { code: -32000, message: error instanceof Error ? error.message : 'Upstream MCP error' },
        }) + '\n',
      )
    }
  }
})
