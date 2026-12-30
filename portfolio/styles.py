"""Custom CSS preserving the dark glassmorphism portfolio identity."""

PORTFOLIO_CSS = """
<style>
  /* Hide default Streamlit chrome while keeping accessibility intact */
  [data-testid="stHeader"],
  [data-testid="stToolbar"],
  [data-testid="stDecoration"],
  [data-testid="stStatusWidget"],
  #MainMenu,
  footer {
    display: none !important;
  }

  :root {
    --bg-obsidian: #050507;
    --glass-bg-top: rgba(22, 27, 44, 0.78);
    --glass-bg-bot: rgba(11, 14, 24, 0.68);
    --glass-border: rgba(255, 255, 255, 0.14);
    --glass-border-hover: rgba(129, 140, 248, 0.45);
    --text-primary: #f8fafc;
    --text-secondary: #e2e8f0;
    --text-muted: #cbd5e1;
    --accent-sky: #7dd3fc;
    --accent-indigo: #818cf8;
    --accent-violet: #a78bfa;
    --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-display: 'Plus Jakarta Sans', 'Inter', sans-serif;
    --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  }

  html, body, .stApp, [data-testid="stAppViewContainer"], [data-testid="stMain"] {
    background-color: var(--bg-obsidian) !important;
    color: var(--text-primary) !important;
    font-family: var(--font-sans) !important;
    scroll-behavior: smooth;
    overflow-x: clip;
  }

  [data-testid="stMainBlockContainer"] {
    max-width: 1280px !important;
    padding: 0 1.25rem 4rem 1.25rem !important;
    position: relative;
    z-index: 2;
  }

  /* Ambient animated background layers */
  .pf-bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
    background: #050507;
  }
  .pf-bg-vignette {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 90% 60% at 50% -10%, rgba(56, 78, 178, 0.28) 0%, rgba(15, 23, 42, 0.1) 48%, rgba(5, 5, 7, 0) 76%);
  }
  .pf-orb {
    position: absolute;
    border-radius: 9999px;
    filter: blur(120px);
    opacity: 0.28;
    will-change: transform;
  }
  .pf-orb-a {
    top: -120px; left: -120px; width: 520px; height: 520px;
    background: radial-gradient(circle, rgba(56, 189, 248, 0.55) 0%, rgba(59, 130, 246, 0.15) 55%, transparent 75%);
    animation: pf-float-a 22s ease-in-out infinite;
  }
  .pf-orb-b {
    top: 18%; right: -140px; width: 560px; height: 560px;
    background: radial-gradient(circle, rgba(139, 92, 246, 0.55) 0%, rgba(79, 70, 229, 0.18) 55%, transparent 75%);
    animation: pf-float-b 27s ease-in-out infinite;
  }
  .pf-orb-c {
    bottom: -160px; left: 28%; width: 480px; height: 480px;
    background: radial-gradient(circle, rgba(34, 211, 238, 0.4) 0%, rgba(99, 102, 241, 0.14) 55%, transparent 75%);
    animation: pf-float-c 19s ease-in-out infinite;
  }
  .pf-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(255, 255, 255, 0.036) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255, 255, 255, 0.036) 1px, transparent 1px);
    background-size: 64px 64px;
    mask-image: radial-gradient(ellipse 80% 65% at 50% 18%, #000 35%, transparent 100%);
    -webkit-mask-image: radial-gradient(ellipse 80% 65% at 50% 18%, #000 35%, transparent 100%);
  }
  .pf-pointer-glow {
    position: absolute;
    width: 520px; height: 520px;
    border-radius: 9999px;
    background: radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, rgba(129, 140, 248, 0.09) 45%, transparent 72%);
    filter: blur(80px);
    transform: translate3d(-600px, -600px, 0);
    transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  @keyframes pf-float-a { 0%,100%{transform:translate3d(0,0,0) scale(1)} 50%{transform:translate3d(40px,-28px,0) scale(1.06)} }
  @keyframes pf-float-b { 0%,100%{transform:translate3d(0,0,0) scale(1)} 50%{transform:translate3d(-36px,32px,0) scale(1.08)} }
  @keyframes pf-float-c { 0%,100%{transform:translate3d(0,0,0) scale(1)} 50%{transform:translate3d(24px,24px,0) scale(0.95)} }

  /* Scroll progress bar */
  .pf-progress {
    position: fixed;
    top: 0; left: 0; right: 0;
    height: 2px;
    z-index: 90;
    transform-origin: left center;
    transform: scaleX(0);
    background: linear-gradient(90deg, #38bdf8 0%, #818cf8 50%, #a78bfa 100%);
    box-shadow: 0 0 12px rgba(56, 189, 248, 0.65);
  }

  /* Floating glass navbar */
  .pf-nav-wrap {
    position: fixed;
    top: 14px; left: 0; right: 0;
    z-index: 80;
    padding: 0 16px;
    pointer-events: none;
  }
  .pf-nav {
    pointer-events: auto;
    max-width: 1240px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 9px 18px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: rgba(11, 14, 26, 0.82);
    backdrop-filter: blur(22px);
    -webkit-backdrop-filter: blur(22px);
    box-shadow: 0 20px 54px -20px rgba(0, 0, 0, 0.92), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  }
  .pf-brand {
    display: inline-flex; align-items: center; gap: 10px;
    text-decoration: none; color: #fff; font-weight: 700; font-size: 16px;
  }
  .pf-monogram {
    width: 36px; height: 36px; border-radius: 999px;
    display: inline-flex; align-items: center; justify-content: center;
    font-family: var(--font-mono); font-size: 13px; font-weight: 600; color: #fff;
    border: 1px solid rgba(125, 211, 252, 0.35);
    background: linear-gradient(135deg, rgba(56,189,248,0.28), rgba(99,102,241,0.26), rgba(167,139,250,0.26));
  }
  .pf-nav-links {
    display: flex; align-items: center; gap: 2px; flex-wrap: nowrap;
  }
  .pf-nav-link {
    text-decoration: none;
    color: rgba(226, 232, 240, 0.9);
    font-size: 14.5px;
    font-weight: 500;
    padding: 7px 13px;
    border-radius: 999px;
    transition: all 0.2s ease;
    white-space: nowrap;
  }
  .pf-nav-link:hover, .pf-nav-link.active {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.12);
  }
  .pf-nav-link.active {
    border: 1px solid rgba(125, 211, 252, 0.28);
  }
  .pf-nav-actions {
    display: flex; align-items: center; gap: 8px;
  }
  .pf-icon-btn {
    width: 36px; height: 36px; border-radius: 999px;
    display: inline-flex; align-items: center; justify-content: center;
    color: #fff; text-decoration: none;
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: rgba(255, 255, 255, 0.06);
    transition: all 0.2s ease;
  }
  .pf-icon-btn:hover {
    border-color: rgba(125, 211, 252, 0.5);
    background: rgba(255, 255, 255, 0.14);
  }
  .pf-menu-btn {
    display: none;
    width: 40px; height: 40px; border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    background: rgba(255, 255, 255, 0.08);
    color: #fff; font-size: 18px; cursor: pointer;
    align-items: center; justify-content: center;
  }
  .pf-mobile-drawer {
    display: none;
    pointer-events: auto;
    max-width: 1240px;
    margin: 10px auto 0;
    padding: 14px;
    border-radius: 22px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: rgba(12, 16, 29, 0.96);
    backdrop-filter: blur(22px);
    box-shadow: 0 30px 80px -20px rgba(0, 0, 0, 0.92);
  }
  .pf-mobile-drawer.open { display: grid; gap: 6px; }
  .pf-mobile-drawer a {
    text-decoration: none; color: #f1f5f9; font-size: 16px; font-weight: 500;
    padding: 12px 14px; border-radius: 14px;
  }
  .pf-mobile-drawer a:hover { background: rgba(255, 255, 255, 0.08); }

  /* Shared typography & glass cards */
  .pf-section {
    position: relative;
    padding: 76px 0;
    scroll-margin-top: 96px;
  }
  .pf-eyebrow {
    display: inline-flex; align-items: center; gap: 9px;
    padding: 6px 14px; border-radius: 999px;
    border: 1px solid rgba(125, 211, 252, 0.28);
    background: rgba(56, 189, 248, 0.09);
    color: #bae6fd;
    font-family: var(--font-mono);
    font-size: 12.5px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase;
  }
  .pf-dot {
    width: 7px; height: 7px; border-radius: 999px;
    background: #38bdf8; box-shadow: 0 0 10px rgba(56, 189, 248, 0.9);
  }
  .pf-h2 {
    font-family: var(--font-display);
    font-size: clamp(32px, 4.2vw, 48px);
    font-weight: 800; line-height: 1.12; letter-spacing: -0.03em;
    color: #ffffff; margin: 16px 0 12px;
  }
  .pf-lead {
    font-size: clamp(16.5px, 1.5vw, 18.5px);
    line-height: 1.72; color: #e2e8f0; max-width: 700px; margin: 0 0 36px;
  }
  .pf-glass {
    position: relative;
    overflow: hidden;
    border-radius: 22px;
    border: 1px solid var(--glass-border);
    background: linear-gradient(180deg, var(--glass-bg-top) 0%, var(--glass-bg-bot) 100%);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 24px 60px -24px rgba(0, 0, 0, 0.85);
    transition: border-color 0.28s ease, box-shadow 0.28s ease, transform 0.28s ease;
  }
  .pf-glass:hover {
    border-color: var(--glass-border-hover);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 28px 68px -24px rgba(56, 189, 248, 0.22);
  }
  .pf-glass::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(420px circle at var(--mx, -400px) var(--my, -400px), rgba(99, 102, 241, 0.18), transparent 68%);
    opacity: var(--spot, 0);
    transition: opacity 0.25s ease;
  }
  .pf-glass > * { position: relative; z-index: 1; }

  .pf-grad-hero {
    background: linear-gradient(125deg, #ffffff 10%, #e0e7ff 45%, #7dd3fc 80%, #c4b5fd 100%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .pf-grad-accent {
    background: linear-gradient(110deg, #38bdf8 0%, #818cf8 52%, #a78bfa 100%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }

  /* Hero */
  .pf-hero-section {
    padding-top: 112px;
    padding-bottom: 36px;
  }
  .pf-hero-card {
    padding: clamp(26px, 4vw, 56px);
    border-radius: 30px;
    border-top-color: rgba(125, 211, 252, 0.35);
  }
  .pf-hero-grid {
    display: grid;
    grid-template-columns: 1.35fr 0.65fr;
    gap: 42px;
    align-items: center;
  }
  .pf-badges { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 24px; }
  .pf-badge-live {
    display: inline-flex; align-items: center; gap: 9px;
    padding: 8px 15px; border-radius: 999px;
    border: 1px solid rgba(52, 211, 153, 0.38);
    background: rgba(16, 185, 129, 0.13);
    color: #d1fae5; font-size: 13.5px; font-weight: 500;
  }
  .pf-pulse {
    width: 9px; height: 9px; border-radius: 999px; background: #34d399;
    box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.7);
    animation: pf-ping 2s ease-out infinite;
  }
  @keyframes pf-ping {
    0% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.65); }
    70% { box-shadow: 0 0 0 9px rgba(52, 211, 153, 0); }
    100% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0); }
  }
  .pf-badge-loc {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 8px 14px; border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.15);
    background: rgba(255, 255, 255, 0.06);
    color: #e2e8f0; font-size: 13.5px;
  }
  .pf-hero-name {
    font-family: var(--font-display);
    font-size: clamp(38px, 6.2vw, 76px);
    font-weight: 800; line-height: 1.03; letter-spacing: -0.04em;
    margin: 0;
  }
  .pf-hero-headline {
    font-family: var(--font-display);
    font-size: clamp(19px, 2.3vw, 30px);
    font-weight: 600; line-height: 1.32; color: #bae6fd;
    margin: 18px 0 0;
  }
  .pf-hero-intro {
    font-size: clamp(16.5px, 1.5vw, 19px);
    line-height: 1.75; color: #f1f5f9;
    margin: 22px 0 0; max-width: 660px;
  }
  .pf-btn-row { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
  .pf-btn {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 13px 24px; border-radius: 999px;
    font-size: 15.5px; font-weight: 600; text-decoration: none;
    cursor: pointer; transition: all 0.22s ease; border: none;
  }
  .pf-btn:active { transform: scale(0.97); }
  .pf-btn-primary {
    background: linear-gradient(90deg, #38bdf8 0%, #818cf8 55%, #a78bfa 100%);
    color: #06070c !important;
    box-shadow: 0 12px 30px -10px rgba(99, 102, 241, 0.6);
  }
  .pf-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 16px 38px -10px rgba(56, 189, 248, 0.7); }
  .pf-btn-secondary {
    background: rgba(255, 255, 255, 0.08); color: #ffffff !important;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  .pf-btn-secondary:hover { background: rgba(255, 255, 255, 0.14); border-color: rgba(125, 211, 252, 0.5); }

  .pf-socials {
    display: flex; flex-wrap: wrap; gap: 10px;
    margin-top: 30px; padding-top: 24px;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
  }
  .pf-social-pill {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 9px 16px; border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.15);
    background: rgba(255, 255, 255, 0.06);
    color: #f1f5f9 !important; text-decoration: none;
    font-size: 14px; font-weight: 500;
    transition: all 0.2s ease;
  }
  .pf-social-pill:hover { border-color: rgba(129, 140, 248, 0.5); background: rgba(255, 255, 255, 0.13); color: #fff !important; }

  .pf-snapshot {
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(10, 14, 27, 0.86);
    padding: 22px;
  }
  .pf-snap-head {
    display: flex; align-items: center; justify-content: space-between;
    padding-bottom: 14px; margin-bottom: 16px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    font-family: var(--font-mono); font-size: 12px; color: #cbd5e1;
  }
  .pf-dots { display: flex; gap: 7px; }
  .pf-dots span { width: 10px; height: 10px; border-radius: 999px; background: rgba(255,255,255,0.22); }
  .pf-dots span:last-child { background: #38bdf8; }
  .pf-snap-row {
    display: flex; justify-content: space-between; gap: 12px;
    font-family: var(--font-mono); font-size: 13px; padding: 7px 0;
  }
  .pf-snap-k { color: #94a3b8; }
  .pf-snap-v { color: #fff; font-weight: 600; text-align: right; }
  .pf-snap-box {
    margin-top: 18px; padding: 14px; border-radius: 14px;
    border: 1px solid rgba(129, 140, 248, 0.3);
    background: linear-gradient(135deg, rgba(99,102,241,0.16), rgba(56,189,248,0.08));
  }
  .pf-snap-box-title {
    font-family: var(--font-mono); font-size: 11.5px; font-weight: 600;
    letter-spacing: 0.12em; text-transform: uppercase; color: #bae6fd; margin: 0 0 10px;
  }
  .pf-tag-wrap { display: flex; flex-wrap: wrap; gap: 7px; }
  .pf-tag {
    padding: 5px 11px; border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.07);
    color: #f8fafc; font-size: 12.5px; font-weight: 500;
  }
  .pf-tag-mono { font-family: var(--font-mono); font-size: 13px; }

  /* Grids */
  .pf-about-grid { display: grid; grid-template-columns: 1.35fr 1fr; gap: 22px; }
  .pf-stats-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }
  .pf-card-pad { padding: clamp(22px, 3vw, 34px); }
  .pf-mini-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 28px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.12); }
  .pf-mini-box { padding: 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.05); }
  .pf-stat-num { font-family: var(--font-display); font-size: 46px; font-weight: 800; line-height: 1.05; margin: 12px 0 6px; }
  .pf-card-title { font-family: var(--font-display); font-size: clamp(20px, 2vw, 24px); font-weight: 700; color: #fff; margin: 0; }
  .pf-card-body { font-size: 16.5px; line-height: 1.74; color: #e2e8f0; margin: 10px 0 0; }

  /* Skills filter tabs */
  .pf-filter-bar { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 26px; }
  .pf-filter-btn {
    padding: 9px 17px; border-radius: 999px; cursor: pointer;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.05);
    color: #e2e8f0; font-size: 14.5px; font-weight: 500;
    transition: all 0.2s ease;
  }
  .pf-filter-btn:hover { border-color: rgba(255,255,255,0.28); color: #fff; }
  .pf-filter-btn.active {
    border-color: rgba(125, 211, 252, 0.5);
    background: linear-gradient(90deg, rgba(56,189,248,0.24), rgba(99,102,241,0.28));
    color: #fff;
  }
  .pf-skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .pf-skill-chip {
    display: inline-flex; flex-direction: column;
    padding: 10px 14px; border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.06);
    transition: all 0.2s ease;
  }
  .pf-skill-chip:hover { border-color: rgba(125, 211, 252, 0.45); background: rgba(255, 255, 255, 0.11); }
  .pf-skill-name { font-size: 15px; font-weight: 600; color: #fff; }
  .pf-skill-note { font-size: 12.5px; color: #cbd5e1; margin-top: 2px; }

  /* Projects */
  .pf-rag-card {
    border-color: rgba(129, 140, 248, 0.38);
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.14), rgba(16, 20, 38, 0.85), rgba(34, 211, 238, 0.07));
    margin-bottom: 28px;
  }
  .pf-rag-top { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 30px; align-items: stretch; }
  .pf-projects-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 26px; }
  .pf-proj-visual {
    border-radius: 16px;
    border: 1px solid rgba(129, 140, 248, 0.26);
    background: linear-gradient(135deg, #10152b, #090c18);
    padding: 20px;
    display: flex; flex-direction: column; justify-content: space-between;
    min-height: 200px;
  }
  .pf-proj-visual-cyan { border-color: rgba(56, 189, 248, 0.26); background: linear-gradient(135deg, #0b1724, #070a12); }
  .pf-proj-visual-violet { border-color: rgba(167, 139, 250, 0.26); background: linear-gradient(135deg, #141026, #070a12); }
  .pf-rag-nodes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 18px 0; }
  .pf-rag-node {
    text-align: center; padding: 14px 8px; border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.06);
  }
  .pf-rag-node strong { display: block; color: #fff; font-size: 13px; }
  .pf-rag-node span { display: block; color: #cbd5e1; font-family: var(--font-mono); font-size: 11px; margin-top: 3px; }
  .pf-bars { display: flex; align-items: flex-end; gap: 7px; height: 68px; margin: 18px 0; }
  .pf-bar { flex: 1; border-radius: 4px 4px 0 0; background: linear-gradient(to top, rgba(139,92,246,0.32), rgba(125,211,252,0.88)); }

  .pf-list { list-style: none; padding: 0; margin: 18px 0 0; display: grid; gap: 9px; }
  .pf-list-2 { grid-template-columns: repeat(2, 1fr); gap: 10px 18px; }
  .pf-list li {
    position: relative; padding-left: 18px;
    font-size: 15.5px; line-height: 1.62; color: #e2e8f0;
  }
  .pf-list li::before {
    content: ""; position: absolute; left: 0; top: 9px;
    width: 7px; height: 7px; border-radius: 999px;
    background: #38bdf8; box-shadow: 0 0 8px rgba(56, 189, 248, 0.8);
  }
  .pf-list-violet li::before { background: #a78bfa; box-shadow: 0 0 8px rgba(167, 139, 250, 0.8); }

  /* Architecture explorer */
  .pf-arch-toggle {
    margin-top: 22px; width: 100%; cursor: pointer;
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 16px; border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.14);
    background: rgba(255,255,255,0.06);
    color: #fff; font-size: 14.5px; font-weight: 600;
  }
  .pf-arch-toggle:hover { border-color: rgba(129,140,248,0.45); background: rgba(255,255,255,0.1); }
  .pf-arch-body { display: none; margin-top: 14px; padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.12); background: rgba(8,11,22,0.92); }
  .pf-arch-body.open { display: block; }
  .pf-pipeline { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 16px; }
  .pf-step-btn {
    cursor: pointer; text-align: left;
    padding: 8px 12px; border-radius: 11px;
    border: 1px solid rgba(255,255,255,0.14);
    background: rgba(255,255,255,0.05); color: #f1f5f9;
    transition: all 0.2s ease;
  }
  .pf-step-btn small { display: block; font-family: var(--font-mono); font-size: 10px; color: #94a3b8; text-transform: uppercase; }
  .pf-step-btn span { display: block; font-size: 13px; font-weight: 600; margin-top: 2px; }
  .pf-step-btn.active { border-color: rgba(125,211,252,0.6); background: rgba(99,102,241,0.24); color: #fff; }
  .pf-arrow { color: #64748b; font-size: 14px; }
  .pf-step-detail {
    margin-top: 16px; padding: 14px 16px; border-radius: 12px;
    border: 1px solid rgba(125,211,252,0.22); background: rgba(255,255,255,0.05);
  }
  .pf-step-detail small { font-family: var(--font-mono); font-size: 11.5px; color: #7dd3fc; text-transform: uppercase; letter-spacing: 0.1em; }
  .pf-step-detail strong { display: block; color: #fff; font-size: 16px; margin-top: 4px; }
  .pf-step-detail p { color: #e2e8f0; font-size: 14.5px; line-height: 1.6; margin: 5px 0 0; }

  /* Education, Certs, Leadership, Contact */
  .pf-edu-wrap { position: relative; padding-left: 34px; }
  .pf-edu-line {
    position: absolute; left: 10px; top: 8px; bottom: 8px; width: 1px;
    background: linear-gradient(to bottom, rgba(56,189,248,0.8), rgba(129,140,248,0.5), transparent);
  }
  .pf-edu-node {
    position: absolute; left: 2px; top: 34px; width: 17px; height: 17px;
    border-radius: 999px; border: 2px solid #7dd3fc; background: #070910;
    box-shadow: 0 0 18px rgba(56,189,248,0.7);
  }
  .pf-edu-flex { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; flex-wrap: wrap; }
  .pf-cgpa-box {
    padding: 18px 28px; border-radius: 18px;
    border: 1px solid rgba(56,189,248,0.38);
    background: linear-gradient(135deg, rgba(56,189,248,0.18), rgba(99,102,241,0.12));
    text-align: right;
  }
  .pf-certs-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px; }
  .pf-lead-grid { display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 28px; align-items: start; }
  .pf-contact-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
  .pf-contact-row {
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    padding: 16px; border-radius: 16px;
    border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.06);
  }
  .pf-contact-row a { color: #fff; text-decoration: none; font-weight: 600; font-size: 15.5px; word-break: break-word; }
  .pf-copy-btn {
    padding: 8px 14px; border-radius: 999px; cursor: pointer;
    border: 1px solid rgba(125,211,252,0.4); background: rgba(56,189,248,0.14);
    color: #e0f2fe; font-size: 13px; font-weight: 600; white-space: nowrap;
  }
  .pf-copy-btn:hover { background: rgba(56,189,248,0.26); }

  /* Native Streamlit widget polish for Resume & Contact Form */
  [data-testid="stDownloadButton"] button,
  [data-testid="stFormSubmitButton"] button {
    border-radius: 999px !important;
    font-weight: 600 !important;
    font-size: 15px !important;
    padding: 0.65rem 1.5rem !important;
    background: linear-gradient(90deg, #38bdf8 0%, #818cf8 55%, #a78bfa 100%) !important;
    color: #06070c !important;
    border: none !important;
    box-shadow: 0 12px 30px -10px rgba(99, 102, 241, 0.55) !important;
  }
  [data-testid="stExpander"] {
    background: rgba(14, 18, 34, 0.78) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 18px !important;
    backdrop-filter: blur(18px) !important;
  }
  [data-testid="stForm"] {
    background: linear-gradient(180deg, rgba(22, 27, 44, 0.78), rgba(11, 14, 24, 0.72)) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 22px !important;
    padding: 26px !important;
    backdrop-filter: blur(18px) !important;
  }
  .pf-footer {
    margin-top: 48px; padding: 28px 0 10px;
    border-top: 1px solid rgba(255,255,255,0.12);
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;
    font-size: 14.5px; color: #cbd5e1;
  }
  .pf-footer a { color: #e2e8f0; text-decoration: none; }
  .pf-footer a:hover { color: #7dd3fc; }

  /* Responsive breakpoints */
  @media (max-width: 1024px) {
    .pf-hero-grid, .pf-about-grid, .pf-rag-top, .pf-lead-grid { grid-template-columns: 1fr; }
    .pf-skills-grid, .pf-projects-grid { grid-template-columns: repeat(2, 1fr); }
    .pf-nav-links { display: none; }
    .pf-menu-btn { display: inline-flex; }
  }
  @media (max-width: 680px) {
    .pf-skills-grid, .pf-projects-grid, .pf-certs-grid, .pf-stats-grid, .pf-mini-grid, .pf-list-2, .pf-contact-grid {
      grid-template-columns: 1fr;
    }
    .pf-edu-wrap { padding-left: 26px; }
    .pf-cgpa-box { text-align: left; }
    .pf-section { padding: 54px 0; }
    .pf-hero-section { padding-top: 96px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .pf-orb, .pf-pulse { animation: none !important; }
    html { scroll-behavior: auto; }
  }
</style>
"""
