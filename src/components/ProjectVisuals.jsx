import { motion } from 'framer-motion'
import { Activity, Database, FileSearch, GitMerge, Lock, Sparkles, Workflow } from 'lucide-react'

export function ProjectVisual({ type }) {
  if (type === 'rag') {
    return (
      <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-indigo-400/28 bg-gradient-to-br from-[#10152b] via-[#0c1020] to-[#080a16] p-6">
        {/* Ambient corner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-12 h-52 w-52 rounded-full bg-indigo-500/25 blur-[70px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-cyan-500/20 blur-[65px]"
        />

        {/* Top bar */}
        <div className="relative flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-3 py-1.5 font-mono text-xs font-medium tracking-[0.06em] text-indigo-100 uppercase">
            <Lock className="h-3.5 w-3.5 text-sky-300" />
            Local · API-Independent
          </div>
          <span className="font-mono text-xs text-zinc-300">pipeline.rag</span>
        </div>

        {/* Visual node graph preview */}
        <div className="relative my-6 grid grid-cols-3 gap-3">
          {[
            { icon: FileSearch, label: 'PDF + Chunk', sub: 'Extraction', color: 'text-sky-300' },
            { icon: Database, label: 'ChromaDB', sub: 'Dense Vectors', color: 'text-indigo-200' },
            { icon: GitMerge, label: 'BM25 + RRF', sub: 'Hybrid Fusion', color: 'text-violet-200' },
          ].map((node, idx) => {
            const Icon = node.icon
            return (
              <motion.div
                key={node.label}
                initial={{ opacity: 0.8, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
                className="relative flex flex-col items-center rounded-xl border border-white/14 bg-white/[0.06] px-2.5 py-4 text-center backdrop-blur-md"
              >
                <span
                  className={`mb-2.5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/14 bg-white/[0.07] ${node.color}`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span className="text-[13px] font-semibold text-white">{node.label}</span>
                <span className="mt-1 font-mono text-[11px] text-zinc-300">{node.sub}</span>
              </motion.div>
            )
          })}

          {/* Connecting subtle flow line */}
          <div
            aria-hidden="true"
            className="col-span-3 flex items-center justify-center gap-2 pt-2"
          >
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-sky-400/50 to-indigo-400/50" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-400/12 px-3.5 py-1.5 font-mono text-xs font-medium text-sky-100">
              <Sparkles className="h-3.5 w-3.5" />
              Cross-Encoder → Ollama LLM
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-violet-400/50 to-indigo-400/50" />
          </div>
        </div>

        {/* Bottom schematic bar */}
        <div className="relative flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-black/35 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
            <span className="font-mono text-xs font-medium text-zinc-100">
              Hybrid Retrieval + Reranking
            </span>
          </div>
          <span className="font-mono text-xs text-zinc-300">9 stages</span>
        </div>
      </div>
    )
  }

  if (type === 'diagnostics') {
    return (
      <div className="relative flex h-48 flex-col justify-between overflow-hidden rounded-xl border border-cyan-400/22 bg-gradient-to-br from-[#0b1724] via-[#090e1a] to-[#070a12] p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-cyan-500/22 blur-[55px]"
        />
        <div className="relative flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.06em] text-cyan-200 uppercase">
            <Activity className="h-3.5 w-3.5" />
            Multi-Sensor Signal Preview
          </span>
          <span className="font-mono text-xs text-zinc-300">FastAPI</span>
        </div>

        {/* Illustrative waveform SVG */}
        <svg
          viewBox="0 0 360 72"
          fill="none"
          aria-hidden="true"
          className="relative my-2 h-18 w-full"
        >
          <defs>
            <linearGradient
              id="waveGradA"
              x1="0"
              y1="0"
              x2="360"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
              <stop offset="45%" stopColor="#38bdf8" stopOpacity="1" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient
              id="waveGradB"
              x1="0"
              y1="0"
              x2="360"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.15" />
              <stop offset="60%" stopColor="#a78bfa" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path d="M0 36 H360" stroke="rgba(255,255,255,0.09)" strokeDasharray="4 4" />
          <motion.path
            d="M0 40 C24 38, 34 18, 56 20 C78 22, 86 52, 108 50 C130 48, 138 14, 160 16 C182 18, 194 48, 214 44 C236 40, 248 24, 270 28 C292 32, 304 54, 326 42 C340 34, 350 36, 360 36"
            stroke="url(#waveGradA)"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M0 48 C30 44, 48 56, 76 42 C104 28, 128 30, 156 46 C184 62, 210 22, 238 30 C266 38, 294 18, 324 34 C340 42, 350 38, 360 40"
            stroke="url(#waveGradB)"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 1.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>

        <div className="relative flex items-center justify-between font-mono text-xs text-zinc-200">
          <span>Feature Extraction</span>
          <span className="text-cyan-200">Random Forest → UI</span>
        </div>
      </div>
    )
  }

  // Analytics / ETL Preview
  const bars = [38, 56, 44, 72, 62, 86, 68, 92, 74, 82]
  return (
    <div className="relative flex h-48 flex-col justify-between overflow-hidden rounded-xl border border-violet-400/22 bg-gradient-to-br from-[#141026] via-[#0c0e1c] to-[#070a12] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-violet-500/22 blur-[55px]"
      />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.06em] text-violet-200 uppercase">
          <Workflow className="h-3.5 w-3.5" />
          ETL &amp; Sales Trend Preview
        </span>
        <span className="font-mono text-xs text-zinc-300">MySQL</span>
      </div>

      {/* Abstract geometric bars */}
      <div aria-hidden="true" className="relative flex h-18 items-end gap-2 px-1">
        {bars.map((height, idx) => (
          <motion.div
            key={idx}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.65,
              delay: idx * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ height: `${height}%`, transformOrigin: 'bottom' }}
            className={`flex-1 rounded-t-sm ${
              idx >= 7
                ? 'bg-gradient-to-t from-indigo-500/50 to-sky-300/95'
                : 'bg-gradient-to-t from-violet-500/28 to-indigo-300/68'
            }`}
          />
        ))}
      </div>

      <div className="relative flex items-center justify-between font-mono text-xs text-zinc-200">
        <span>Pandas → SQLAlchemy</span>
        <span className="text-violet-200">SQL → Visuals</span>
      </div>
    </div>
  )
}
