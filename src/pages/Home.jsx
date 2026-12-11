import { motion } from 'framer-motion'
import { GitMerge, GitPullRequest, Trophy } from 'lucide-react'
import DitherAvatar from '../components/bits/DitherAvatar.jsx'
import DecryptedText from '../components/bits/DecryptedText.jsx'
import CountUp from '../components/bits/CountUp.jsx'
import { Brand } from '../components/Icons.jsx'
import { Pill, GoButton, SectionTitle, Tag } from '../components/ui.jsx'
import { profile, socials, flagship } from '../data.js'
import { useContributions } from '../github.js'

const ease = [0.22, 1, 0.36, 1]

export default function Home() {
  const { groups, stats: ossStats } = useContributions()
  // one merged PR from each project, so the list shows breadth rather than one repo
  const recent = groups
    .map((p) => {
      const it = p.items.find((i) => i.kind === 'pr' && i.status === 'merged')
      return it && { ...it, repo: p.name }
    })
    .filter(Boolean)
    .slice(0, 5)

  return (
    <div className="mx-auto max-w-[760px] px-4 pt-10 pb-36 sm:pt-16">
      <div className="rounded-sm border border-line bg-panel px-5 py-8 sm:px-10 sm:py-12">
        {/* ------------------------------ hero ------------------------------ */}
        <section className="flex flex-col gap-7 sm:flex-row sm:items-start sm:gap-9">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <DitherAvatar src={profile.avatar} alt="Yash's GitHub avatar" size={176} pixel={2} />
          </motion.div>

          <div className="min-w-0 pt-1">
            <p className="flex items-center gap-2 font-mono text-[12px] text-neutral-400">
              Hi, I&rsquo;m {profile.first}
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-lime" />
              </span>
              {profile.status}
            </p>
            <h1 className="mt-3 font-display text-[2.7rem] leading-[0.95] text-neutral-50 sm:text-[4.1rem]">
              <DecryptedText text={profile.role[0]} className="block" delay={250} replayOnHover />
              <DecryptedText text={profile.role[1]} className="block" delay={520} replayOnHover />
            </h1>
          </div>
        </section>

        {/* --------------------------- intro text --------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9, ease }}
          className="mt-10 space-y-6 font-mono text-[14px] leading-[2.1] sm:text-[14.5px] text-pretty text-neutral-300"
        >
          <p>
            I build DeFi mechanisms in <Pill name="Solidity" /> and <Pill name="Rust" />: hooks on{' '}
            <Pill name="Uniswap V4" />, programs with <Pill name="Anchor" /> and <Pill name="Pinocchio" /> on{' '}
            <Pill name="Solana" />, and account-abstraction tooling around <Pill name="ERC-4337" />.
          </p>
          <p>
            I test with <Pill name="Foundry" />, price with <Pill name="Pyth" />, talk to nodes through{' '}
            <Pill name="Alloy" />, and ship front ends in <Pill name="TypeScript" /> and <Pill name="Next.js" />.
          </p>
          <p>
            Sophomore at IIT Roorkee. Most weeks I read a DeFi paper, then try to build the mechanism it
            describes. Lately I&rsquo;m contributing to <Pill name="Monad" /> tooling and Ethereum clients.
          </p>
        </motion.div>

        <div className="mt-5 -ml-2.5 flex items-center gap-2 text-neutral-300">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="flex size-10 items-center justify-center rounded-md transition duration-150 hover:-translate-y-px hover:bg-white/5 hover:text-white"
            >
              <Brand name={s.icon} size={18} />
            </a>
          ))}
        </div>

        {/* ---------------------------- projects ---------------------------- */}
        <section className="mt-16">
          <SectionTitle>Projects</SectionTitle>
          <ol className="relative ml-1 border-l border-line">
            {flagship.slice(0, 4).map((p) => (
              <li key={p.name} className="relative pb-8 pl-7 last:pb-2">
                <span
                  className="absolute top-2 -left-[4px] size-[7px] rounded-full"
                  style={{ background: p.accent }}
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  {p.links[0] ? (
                    <a
                      href={p.links[0].href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-sans text-[17px] font-bold text-neutral-50 underline-offset-4 hover:underline"
                    >
                      {p.name}
                    </a>
                  ) : (
                    <span className="font-sans text-[17px] font-bold text-neutral-50">{p.name}</span>
                  )}
                  {p.award && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-lime">
                      <Trophy size={12} /> {p.award}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[14px] leading-relaxed text-pretty text-neutral-400">{p.tagline}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 4).map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex justify-center">
            <GoButton to="/projects">View all projects</GoButton>
          </div>
        </section>

        {/* --------------------------- open source -------------------------- */}
        <section className="mt-16">
          <SectionTitle>Open source</SectionTitle>
          <dl className="grid grid-cols-2 border border-line">
            {[
              { n: ossStats.prs, l: 'pull requests' },
              { n: ossStats.merged, l: 'merged' },
            ].map((s, i) => (
              <div key={s.l} className={`px-4 py-5 ${i ? 'border-l border-line' : ''}`}>
                <dd className="font-display text-4xl text-neutral-50">
                  <CountUp to={s.n} />
                </dd>
                <dt className="mt-1 font-mono text-xs text-neutral-400">{s.l}</dt>
              </div>
            ))}
          </dl>

          <ul className="mt-5 divide-y divide-line border-y border-line">
            {recent.map((it) => (
              <li key={it.href}>
                <a
                  href={it.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-3 py-3 transition-colors duration-150 hover:bg-white/[0.02]"
                >
                  <GitMerge size={15} className="mt-0.5 shrink-0 text-violet-400" />
                  <span className="min-w-0 flex-1 text-[14px] text-neutral-300 group-hover:text-white">
                    {it.title}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-neutral-400 tabular-nums">
                    {it.repo} #{it.num}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-center">
            <GoButton to="/open-source">
              <GitPullRequest size={13} /> All contributions
            </GoButton>
          </div>
        </section>
      </div>

      <footer className="mt-8 text-center font-mono text-xs text-neutral-400">
        © {new Date().getFullYear()} Yash Singh · IIT Roorkee
      </footer>
    </div>
  )
}
