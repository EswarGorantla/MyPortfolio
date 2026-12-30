import { ArrowUp, Mail } from 'lucide-react'
import { NAV_ITEMS, PROFILE } from '../data/portfolio'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const year = CURRENT_YEAR

  return (
    <footer className="relative border-t border-white/12 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/16 bg-white/[0.07] font-mono text-xs font-semibold text-white">
              {PROFILE.initials}
            </span>
            <span className="text-base font-semibold text-white">{PROFILE.name}</span>
          </div>
          <p className="text-sm text-zinc-300">
            © {year} {PROFILE.name}. Built with React, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          {NAV_ITEMS.filter((i) => ['about', 'skills', 'projects', 'contact'].includes(i.id)).map(
            (item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="text-[15px] font-medium text-zinc-200 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ),
          )}
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-zinc-200 transition-colors hover:text-sky-300"
          >
            <Mail className="h-4 w-4" />
            Email
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/16 bg-white/[0.07] text-white transition-colors hover:border-sky-300/45 hover:bg-white/[0.14]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </nav>
      </div>
    </footer>
  )
}
