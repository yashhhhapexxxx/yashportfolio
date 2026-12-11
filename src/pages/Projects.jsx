import { Trophy } from 'lucide-react'
import SpotlightCard from '../components/bits/SpotlightCard.jsx'
import { ExtLink, PageHeader, Tag } from '../components/ui.jsx'
import { flagship, archive } from '../data.js'

export default function Projects() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-36">
      <PageHeader title="Projects">
        Protocols, hooks and programs I&rsquo;ve designed and shipped, from hackathon wins to long-running
        research builds.
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2">
        {flagship.map((p, i) => (
          <SpotlightCard
            key={p.name}
            as="article"
            color={`${p.accent}1f`}
            className={`flex flex-col rounded-lg border bg-panel p-6 transition-colors duration-200 sm:p-7 ${
              p.award ? 'border-lime/40 md:col-span-2' : 'border-line hover:border-line-strong'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="size-3 rounded-[3px]" style={{ background: p.accent }} />
                <h2 className="font-sans text-2xl font-bold text-neutral-50">
                  {p.name}
                  {p.alias && <span className="ml-2 font-mono text-sm font-normal text-neutral-400">({p.alias})</span>}
                </h2>
              </div>
              {p.award && (
                <span className="inline-flex items-center gap-1.5 rounded-md bg-lime px-2.5 py-1 font-mono text-xs font-bold text-black">
                  <Trophy size={12} /> {p.award}
                </span>
              )}
            </div>

            <p className={`mt-4 font-serif leading-snug text-balance text-neutral-100 ${i === 0 ? 'text-3xl' : 'text-2xl'}`}>
              {p.tagline}
            </p>
            <p className="mt-3 max-w-[68ch] text-[14.5px] leading-relaxed text-pretty text-neutral-400">{p.summary}</p>

            {p.stats?.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[12px] text-neutral-300 tabular-nums">
                {p.stats.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="size-1 rounded-full" style={{ background: p.accent }} />
                    {s}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
              <div className="flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
              <div className="flex gap-2">
                {p.links.map((l) => (
                  <ExtLink key={l.href} href={l.href}>
                    {l.label}
                  </ExtLink>
                ))}
                {p.note && (
                  <span className="rounded-md border border-dashed border-line-strong px-2.5 py-1 font-mono text-xs text-neutral-400">
                    {p.note}
                  </span>
                )}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      <section className="mt-28">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-serif text-5xl text-neutral-50">Archive</h2>
          <p className="mt-3 text-neutral-400">
            Protocol rebuilds and side projects. Mostly how I learned the mechanisms above.
          </p>
        </div>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {archive.map((a) => (
            <li key={a.name}>
              <a
                href={a.href}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 px-2 py-4 transition-colors duration-150 hover:bg-white/[0.02] sm:grid-cols-[7rem_14rem_1fr_auto]"
              >
                <span className="hidden font-mono text-xs text-neutral-400 tabular-nums sm:block">{a.when}</span>
                <span className="font-semibold [overflow-wrap:anywhere] text-neutral-100 group-hover:text-lime">{a.name}</span>
                <span className="col-span-2 text-sm text-pretty text-neutral-400 sm:col-span-1">{a.desc}</span>
                <span className="row-start-1 hidden font-mono text-xs text-neutral-400 sm:col-start-4 sm:block">
                  {a.stack.join(', ')}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
