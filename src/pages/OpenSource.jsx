import { useState } from 'react'
import { CircleDot, GitMerge, GitPullRequestClosed, GitPullRequestArrow } from 'lucide-react'
import CountUp from '../components/bits/CountUp.jsx'
import { ExtLink, PageHeader } from '../components/ui.jsx'
import { useContributions } from '../github.js'

const STATUS = {
  merged: { icon: GitMerge, tone: 'text-violet-400', label: 'Merged' },
  open: { icon: GitPullRequestArrow, tone: 'text-emerald-400', label: 'Open' },
  closed: { icon: GitPullRequestClosed, tone: 'text-neutral-400', label: 'Closed' },
  issue: { icon: CircleDot, tone: 'text-sky-400', label: 'Issue' },
}

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'merged', label: 'Merged' },
  { id: 'open', label: 'Open' },
  { id: 'issue', label: 'Issues' },
]

export default function OpenSource() {
  const [filter, setFilter] = useState('all')
  const { groups: all, stats: ossStats, live } = useContributions()
  const groups = all
    .map((g) => ({ ...g, shown: g.items.filter((i) => filter === 'all' || i.status === filter) }))
    .filter((g) => g.shown.length)

  return (
    <div className="mx-auto max-w-4xl px-4 pb-36">
      <PageHeader title="Open source" />

      <dl className="grid grid-cols-3 border border-line bg-panel">
        {[
          { n: ossStats.prs, l: 'pull requests' },
          { n: ossStats.merged, l: 'merged' },
          { n: ossStats.issues, l: 'issues filed' },
        ].map((s, i) => (
          <div key={s.l} className={`px-4 py-6 sm:px-5 ${i ? 'border-l border-line' : ''}`}>
            <dd className="font-display text-5xl text-neutral-50">
              <CountUp to={s.n} />
            </dd>
            <dt className="mt-1 font-mono text-xs text-neutral-400">{s.l}</dt>
          </div>
        ))}
      </dl>
      <p role="status" className="mt-3 flex items-center gap-2 font-mono text-xs text-neutral-400">
        <span aria-hidden className={`size-1.5 rounded-full ${live ? 'bg-lime' : 'bg-neutral-600'}`} />
        {live ? 'Updated automatically from GitHub' : 'Saved list. Live data from GitHub is loading or unavailable.'}
      </p>

      <div role="group" aria-label="Filter contributions" className="mt-10 flex flex-wrap gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`min-h-9 rounded-md border px-3.5 py-1.5 font-mono text-xs font-semibold transition duration-150 active:translate-y-px ${
              filter === f.id
                ? 'border-lime bg-lime text-black'
                : 'border-line-strong text-neutral-400 hover:text-white'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {groups.length === 0 && (
          <div className="rounded-lg border border-dashed border-line-strong p-8 text-center">
            <p className="text-neutral-300">Nothing in this filter yet.</p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="mt-4 min-h-9 rounded-md border border-line-strong px-3.5 font-mono text-xs font-semibold text-neutral-200 hover:text-white"
            >
              Show all contributions
            </button>
          </div>
        )}
        {groups.map((g) => (
          <section key={g.name} className="rounded-lg border border-line bg-panel p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-neutral-400">{g.org}</p>
                <h2 className="mt-0.5 font-sans text-xl font-bold text-neutral-50">{g.name}</h2>
                <p className="mt-0.5 font-mono text-[12px] text-neutral-400">{g.tag}</p>
              </div>
              <ExtLink href={`https://github.com/${g.repo}`}>Repository</ExtLink>
            </div>
            {g.summary && (
              <p className="mt-3 max-w-[70ch] text-[14px] leading-relaxed text-pretty text-neutral-400">{g.summary}</p>
            )}

            <ul className="mt-5 divide-y divide-line border-t border-line">
              {g.shown.map((it) => {
                const s = STATUS[it.status]
                const Icon = s.icon
                return (
                  <li key={it.href}>
                    <a
                      href={it.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-start gap-3 py-3 transition-colors duration-150 hover:bg-white/[0.02]"
                    >
                      <Icon size={15} className={`mt-0.5 shrink-0 ${s.tone}`} aria-hidden />
                      <span className="sr-only">{s.label}:</span>
                      <span className="min-w-0 flex-1 text-[15px] text-neutral-300 group-hover:text-white">
                        {it.title}
                      </span>
                      <span className="shrink-0 font-mono text-xs text-neutral-400 tabular-nums">#{it.num}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
