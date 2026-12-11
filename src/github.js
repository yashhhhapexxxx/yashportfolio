import { useEffect, useState } from 'react'
import { openSource, ossSnapshot } from './data.js'

/*
 * Live open-source contributions, read from GitHub's public search API in the
 * visitor's browser. New PRs, merges and closes appear without editing the site.
 *
 * - Two requests per visit (PRs, issues), cached in localStorage for 15 minutes,
 *   which keeps well inside GitHub's unauthenticated limit of 10 searches a minute.
 * - Only work on other people's repos counts (`-user:` drops your own repos).
 * - If GitHub can't be reached, the saved snapshot in data.js is shown instead.
 */

const USER = 'yashhhhapexxxx'
const CACHE_KEY = 'gh-contribs-v1'
const TTL = 15 * 60 * 1000

async function search(q) {
  const url = `https://api.github.com/search/issues?q=${encodeURIComponent(q)}&per_page=100&sort=created&order=desc`
  const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
  if (!res.ok) throw new Error(`GitHub search failed: ${res.status}`)
  return (await res.json()).items
}

function toItem(i) {
  const isPr = Boolean(i.pull_request)
  return {
    repo: i.repository_url.split('/repos/')[1],
    kind: isPr ? 'pr' : 'issue',
    num: i.number,
    title: i.title,
    href: i.html_url,
    status: !isPr ? 'issue' : i.pull_request.merged_at ? 'merged' : i.state === 'open' ? 'open' : 'closed',
  }
}

function readCache() {
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY))
    return c && Array.isArray(c.items) ? c : null
  } catch {
    return null
  }
}

async function fetchLive() {
  const [prs, issues] = await Promise.all([
    search(`author:${USER} type:pr -user:${USER}`),
    search(`author:${USER} type:issue -user:${USER}`),
  ])
  const data = { items: [...prs, ...issues].map(toItem), at: Date.now() }
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch {
    /* storage full or blocked: still show the live data */
  }
  return data
}

// Put items into the curated groups; any repo no group claims gets its own.
function group(items) {
  const groups = openSource.map((g) => ({ ...g, items: [] }))
  const extra = new Map()
  for (const it of items) {
    const g = groups.find((x) => x.repo === it.repo || x.match?.(it.repo))
    if (g) {
      g.items.push(it)
      continue
    }
    if (!extra.has(it.repo)) {
      const [org, name] = it.repo.split('/')
      extra.set(it.repo, { name, org, repo: it.repo, tag: 'Open source', summary: '', items: [] })
    }
    extra.get(it.repo).items.push(it)
  }
  // merged first, then open, closed, issues
  const rank = { merged: 0, open: 1, closed: 2, issue: 3 }
  return [...groups, ...extra.values()]
    .filter((g) => g.items.length)
    .map((g) => ({ ...g, items: [...g.items].sort((a, b) => rank[a.status] - rank[b.status] || b.num - a.num) }))
}

function stats(items) {
  return {
    prs: items.filter((i) => i.kind === 'pr').length,
    merged: items.filter((i) => i.status === 'merged').length,
    issues: items.filter((i) => i.kind === 'issue').length,
  }
}

function shape(data, live) {
  return { groups: group(data.items), stats: stats(data.items), live, at: data.at }
}

// One fetch shared by every component that asks during a visit.
let inflight = null

export function useContributions() {
  const [state, setState] = useState(() => {
    const c = readCache()
    return c ? shape(c, true) : shape({ items: ossSnapshot, at: null }, false)
  })

  useEffect(() => {
    const c = readCache()
    if (c && Date.now() - c.at < TTL) return
    let alive = true
    inflight ??= fetchLive().finally(() => {
      inflight = null
    })
    inflight
      .then((d) => alive && setState(shape(d, true)))
      .catch(() => {
        /* keep the cached or saved list */
      })
    return () => {
      alive = false
    }
  }, [])

  return state
}
