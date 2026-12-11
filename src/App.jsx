import { Suspense, lazy, useEffect, useRef } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { FolderGit2, GitPullRequest, Home as HomeIcon } from 'lucide-react'
import Dock from './components/bits/Dock.jsx'
import { GithubIcon } from './components/Icons.jsx'
import { GH } from './data.js'
import { navigate, usePath } from './router.js'
import Home from './pages/Home.jsx'

// Inner pages load on demand, so the first visit only downloads the home page.
const Projects = lazy(() => import('./pages/Projects.jsx'))
const OpenSource = lazy(() => import('./pages/OpenSource.jsx'))

const routes = {
  '/': { Page: Home, title: 'Yash Singh · Web3 Enthusiast' },
  '/projects': { Page: Projects, title: 'Projects · Yash Singh' },
  '/open-source': { Page: OpenSource, title: 'Open source · Yash Singh' },
}

const nav = [
  { to: '/', label: 'Home', icon: HomeIcon },
  { to: '/projects', label: 'Projects', icon: FolderGit2 },
  { to: '/open-source', label: 'Open source', icon: GitPullRequest },
]

const extra = [{ to: GH, label: 'GitHub', icon: GithubIcon }]

export default function App() {
  const path = usePath().replace(/\/+$/, '') || '/'
  const { Page, title } = routes[path] || routes['/']
  const main = useRef(null)
  const first = useRef(true)

  // Keep the tab title in step with the page, and after an in-app navigation
  // move focus to the new content so keyboard and screen-reader users land on it.
  useEffect(() => {
    document.title = title
    if (first.current) {
      first.current = false
      return
    }
    main.current?.focus({ preventScroll: true })
  }, [title])

  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative isolate min-h-dvh ${path === '/' ? 'bg-grid' : 'bg-ink'}`}>
        <a
          href="#content"
          className="fixed top-3 left-3 z-50 -translate-y-24 rounded-md bg-lime px-3 py-2 font-mono text-sm font-bold text-black focus:translate-y-0"
        >
          Skip to content
        </a>
        {path !== '/' && <div aria-hidden className="bg-rails pointer-events-none fixed inset-0 -z-10" />}
        <AnimatePresence mode="wait">
          <motion.main
            key={path}
            id="content"
            ref={main}
            tabIndex={-1}
            className="outline-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <Suspense fallback={<div className="min-h-dvh" />}>
              <Page />
            </Suspense>
          </motion.main>
        </AnimatePresence>
        <Dock items={nav} extra={extra} path={path} onGo={navigate} />
      </div>
    </MotionConfig>
  )
}
