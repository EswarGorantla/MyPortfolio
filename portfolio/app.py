"""Streamlit portfolio app for Eswar Chowdary Gorantla.

Run locally:
    streamlit run app.py
"""

from __future__ import annotations

import html
from pathlib import Path
from urllib.parse import quote

import streamlit as st

from data import (
    CERTIFICATIONS,
    EDUCATION,
    HIGHLIGHTS,
    LEADERSHIP,
    PROFILE,
    PROJECTS,
    SKILL_CATEGORIES,
)
from styles import PORTFOLIO_CSS

APP_DIR = Path(__file__).parent
RESUME_PATH = APP_DIR / "assets" / "resume.pdf"

st.set_page_config(
    page_title="Eswar Chowdary Gorantla | Computer Science Student & AI/ML Enthusiast",
    page_icon="⚡",
    layout="wide",
    initial_sidebar_state="collapsed",
)

GITHUB_SVG = (
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">'
    '<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217'
    '.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11'
    '-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 '
    '2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 '
    '0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 '
    '9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 '
    '1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 '
    '4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 '
    '10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>'
)

LINKEDIN_SVG = (
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">'
    '<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 '
    '1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 '
    '4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 '
    '1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 '
    '1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 '
    '.774 23.2 0 22.222 0h.003Z"/></svg>'
)

INTERACTIVE_JS = """
<script>
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  // Ambient pointer glow & card spotlight
  const pointerGlow = document.getElementById('pf-pointer-glow');
  if (finePointer && !prefersReduced && pointerGlow) {
    document.addEventListener('pointermove', (e) => {
      pointerGlow.style.transform = `translate3d(${e.clientX - 260}px, ${e.clientY - 260}px, 0)`;
    }, { passive: true });
  }

  document.querySelectorAll('.pf-glass').forEach((card) => {
    if (!finePointer || prefersReduced) return;
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
      card.style.setProperty('--spot', '1');
    }, { passive: true });
    card.addEventListener('pointerleave', () => card.style.setProperty('--spot', '0'));
  });

  // Scroll progress bar & active nav link highlighting
  const progress = document.getElementById('pf-progress');
  const navLinks = Array.from(document.querySelectorAll('.pf-nav-link'));
  const sectionIds = navLinks.map((a) => a.getAttribute('href').replace('#', ''));

  const onScroll = () => {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
    if (progress) progress.style.transform = `scaleX(${Math.min(1, window.scrollY / maxScroll)})`;

    let current = sectionIds[0];
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 200) current = id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile drawer toggle
  const menuBtn = document.getElementById('pf-menu-btn');
  const drawer = document.getElementById('pf-mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? '✕' : '☰';
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      });
    });
  }

  // Zero-rerun skills filter tabs
  const filterBtns = document.querySelectorAll('.pf-filter-btn');
  const skillCards = document.querySelectorAll('.pf-skill-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      skillCards.forEach((card) => {
        card.style.display = (target === 'all' || card.dataset.cat === target) ? '' : 'none';
      });
    });
  });

  // Zero-rerun expandable architecture panels & interactive stage selection
  document.querySelectorAll('.pf-arch-toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const body = document.getElementById(toggle.dataset.target);
      if (!body) return;
      const open = body.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      const arrow = toggle.querySelector('.pf-chev');
      if (arrow) arrow.textContent = open ? '▲' : '▼';
    });
  });

  document.querySelectorAll('.pf-pipeline').forEach((pipe) => {
    const detailId = pipe.dataset.detail;
    const detail = document.getElementById(detailId);
    const btns = pipe.querySelectorAll('.pf-step-btn');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (detail) {
          detail.querySelector('small').textContent = `${btn.dataset.layer} Stage`;
          detail.querySelector('strong').textContent = btn.dataset.label;
          detail.querySelector('p').textContent = btn.dataset.desc;
        }
      });
    });
  });

  // Copy email button
  const copyBtn = document.getElementById('pf-copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = '✓ Copied';
        setTimeout(() => { copyBtn.textContent = 'Copy Email'; }, 2200);
      } catch {
        copyBtn.textContent = email;
      }
    });
  }

  // Animated CGPA counter when visible
  const statEl = document.getElementById('pf-cgpa-counter');
  if (statEl && !prefersReduced && 'IntersectionObserver' in window) {
    const target = parseFloat(statEl.dataset.target || '9.68');
    let animated = false;
    const obs = new IntersectionObserver((entries) => {
      if (animated || !entries[0].isIntersecting) return;
      animated = true;
      const start = performance.now();
      const dur = 1100;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        statEl.textContent = (target * eased).toFixed(2);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      obs.disconnect();
    }, { threshold: 0.3 });
    obs.observe(statEl);
  }
})();
</script>
"""


def _esc(text: str) -> str:
    return html.escape(text, quote=True)


@st.cache_data(show_spinner=False)
def load_resume_bytes(path_str: str) -> bytes | None:
    path = Path(path_str)
    return path.read_bytes() if path.exists() else None


def _render_visual(kind: str) -> str:
    if kind == "rag":
        return """
        <div class="pf-proj-visual">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="pf-tag pf-tag-mono" style="border-color:rgba(129,140,248,0.4);color:#e0e7ff;">LOCAL · API-INDEPENDENT</span>
            <span style="font-family:var(--font-mono);font-size:12px;color:#cbd5e1;">pipeline.rag</span>
          </div>
          <div class="pf-rag-nodes">
            <div class="pf-rag-node"><strong>PDF + Chunk</strong><span>Extraction</span></div>
            <div class="pf-rag-node"><strong>ChromaDB</strong><span>Dense Vectors</span></div>
            <div class="pf-rag-node"><strong>BM25 + RRF</strong><span>Hybrid Fusion</span></div>
          </div>
          <div style="text-align:center;margin-bottom:14px;">
            <span class="pf-tag pf-tag-mono" style="border-color:rgba(56,189,248,0.4);background:rgba(56,189,248,0.12);color:#e0f2fe;">Cross-Encoder → Ollama LLM</span>
          </div>
          <div style="display:flex;justify-content:space-between;padding:10px 14px;border-radius:12px;border:1px solid rgba(255,255,255,0.12);background:rgba(0,0,0,0.35);font-family:var(--font-mono);font-size:12px;color:#e2e8f0;">
            <span>● Hybrid Retrieval + Reranking</span><span>9 stages</span>
          </div>
        </div>
        """
    if kind == "diagnostics":
        return """
        <div class="pf-proj-visual pf-proj-visual-cyan">
          <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:12px;color:#bae6fd;">
            <span>MULTI-SENSOR SIGNAL PREVIEW</span><span>FastAPI</span>
          </div>
          <svg viewBox="0 0 360 72" fill="none" aria-hidden="true" style="width:100%;height:70px;margin:14px 0;">
            <path d="M0 36 H360" stroke="rgba(255,255,255,0.1)" stroke-dasharray="4 4"/>
            <path d="M0 40 C24 38, 34 18, 56 20 C78 22, 86 52, 108 50 C130 48, 138 14, 160 16 C182 18, 194 48, 214 44 C236 40, 248 24, 270 28 C292 32, 304 54, 326 42 C340 34, 350 36, 360 36" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M0 48 C30 44, 48 56, 76 42 C104 28, 128 30, 156 46 C184 62, 210 22, 238 30 C266 38, 294 18, 324 34 C340 42, 350 38, 360 40" stroke="#a78bfa" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.75"/>
          </svg>
          <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:12px;color:#e2e8f0;">
            <span>Feature Extraction</span><span style="color:#bae6fd;">Random Forest → UI</span>
          </div>
        </div>
        """
    bars = "".join(f'<div class="pf-bar" style="height:{h}%"></div>' for h in (38, 56, 44, 72, 62, 86, 68, 92, 74, 82))
    return f"""
    <div class="pf-proj-visual pf-proj-visual-violet">
      <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:12px;color:#ddd6fe;">
        <span>ETL &amp; SALES TREND PREVIEW</span><span>MySQL</span>
      </div>
      <div class="pf-bars" aria-hidden="true">{bars}</div>
      <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:12px;color:#e2e8f0;">
        <span>Pandas → SQLAlchemy</span><span style="color:#ddd6fe;">SQL → Visuals</span>
      </div>
    </div>
    """


def _render_architecture(project: dict) -> str:
    pid = project["id"]
    steps = project["architecture_steps"]
    is_open = bool(project["featured"])
    nodes = []
    for idx, (label, short, layer, desc) in enumerate(steps):
        active = " active" if idx == 0 else ""
        nodes.append(
            f'<button type="button" class="pf-step-btn{active}" '
            f'data-layer="{_esc(layer)}" data-label="{_esc(label)}" data-desc="{_esc(desc)}">'
            f'<small>{idx + 1:02d} · {_esc(short)}</small><span>{_esc(label)}</span></button>'
        )
        if idx < len(steps) - 1:
            nodes.append('<span class="pf-arrow" aria-hidden="true">→</span>')
    first_label, _, first_layer, first_desc = steps[0]
    return f"""
    <button type="button" class="pf-arch-toggle" data-target="arch-{pid}" aria-expanded="{'true' if is_open else 'false'}">
      <span>Technical Architecture <span class="pf-tag pf-tag-mono" style="margin-left:8px;padding:2px 8px;font-size:11px;">{len(steps)} stages</span></span>
      <span class="pf-chev">{'▲' if is_open else '▼'}</span>
    </button>
    <div id="arch-{pid}" class="pf-arch-body{' open' if is_open else ''}">
      <p style="margin:0;font-size:15px;line-height:1.65;color:#e2e8f0;">{_esc(project['architecture_summary'])}</p>
      <div class="pf-pipeline" data-detail="detail-{pid}">{"".join(nodes)}</div>
      <div id="detail-{pid}" class="pf-step-detail">
        <small>{_esc(first_layer)} Stage</small>
        <strong>{_esc(first_label)}</strong>
        <p>{_esc(first_desc)}</p>
      </div>
    </div>
    """


@st.cache_data(show_spinner=False)
def build_top_markup() -> str:
    nav_items = [
        ("home", "Home"),
        ("about", "About"),
        ("skills", "Skills"),
        ("projects", "Projects"),
        ("education", "Education"),
        ("certifications", "Certifications"),
        ("leadership", "Leadership"),
        ("contact", "Contact"),
    ]
    nav_links = "".join(
        f'<a class="pf-nav-link{" active" if i == 0 else ""}" href="#{nid}">{lbl}</a>'
        for i, (nid, lbl) in enumerate(nav_items)
    )
    mobile_links = "".join(f'<a href="#{nid}">{lbl}</a>' for nid, lbl in nav_items)

    return f"""
    <div class="pf-bg" aria-hidden="true">
      <div class="pf-bg-vignette"></div>
      <div class="pf-orb pf-orb-a"></div>
      <div class="pf-orb pf-orb-b"></div>
      <div class="pf-orb pf-orb-c"></div>
      <div class="pf-grid"></div>
      <div id="pf-pointer-glow" class="pf-pointer-glow"></div>
    </div>
    <div id="pf-progress" class="pf-progress" aria-hidden="true"></div>

    <div class="pf-nav-wrap">
      <nav class="pf-nav" aria-label="Primary navigation">
        <a class="pf-brand" href="#home">
          <span class="pf-monogram">{_esc(PROFILE['initials'])}</span>
          <span>Eswar<span style="color:#7dd3fc;">.dev</span></span>
        </a>
        <div class="pf-nav-links">{nav_links}</div>
        <div class="pf-nav-actions">
          <a class="pf-icon-btn" href="{_esc(PROFILE['linkedin_url'])}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn">{LINKEDIN_SVG}</a>
          <a class="pf-icon-btn" href="{_esc(PROFILE['github_url'])}" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub">{GITHUB_SVG}</a>
          <button id="pf-menu-btn" type="button" class="pf-menu-btn" aria-label="Toggle navigation" aria-expanded="false">☰</button>
        </div>
      </nav>
      <div id="pf-mobile-drawer" class="pf-mobile-drawer">{mobile_links}</div>
    </div>

    <section id="home" class="pf-hero-section">
      <div class="pf-glass pf-hero-card">
        <div class="pf-hero-grid">
          <div>
            <div class="pf-badges">
              <span class="pf-badge-live"><span class="pf-pulse"></span>{_esc(PROFILE['availability'])}</span>
              <span class="pf-badge-loc">📍 {_esc(PROFILE['location'])}</span>
            </div>
            <h1 class="pf-hero-name pf-grad-hero">{_esc(PROFILE['name'])}</h1>
            <p class="pf-hero-headline">{_esc(PROFILE['headline'])}</p>
            <p class="pf-hero-intro">{_esc(PROFILE['hero_intro'])}</p>
            <div class="pf-btn-row">
              <a class="pf-btn pf-btn-primary" href="#projects">View My Projects ↘</a>
              <a class="pf-btn pf-btn-secondary" href="#resume">Download Resume ↓</a>
              <a class="pf-btn pf-btn-secondary" href="#contact">Contact Me</a>
            </div>
            <div class="pf-socials">
              <a class="pf-social-pill" href="{_esc(PROFILE['github_url'])}" target="_blank" rel="noopener noreferrer">{GITHUB_SVG} GitHub ↗</a>
              <a class="pf-social-pill" href="{_esc(PROFILE['linkedin_url'])}" target="_blank" rel="noopener noreferrer">{LINKEDIN_SVG} LinkedIn ↗</a>
              <a class="pf-social-pill" href="mailto:{_esc(PROFILE['email'])}">✉ Email</a>
            </div>
          </div>

          <div class="pf-snapshot">
            <div class="pf-snap-head">
              <div class="pf-dots"><span></span><span></span><span></span></div>
              <span>snapshot.json</span>
            </div>
            <div class="pf-snap-row"><span class="pf-snap-k">focus</span><span class="pf-snap-v">AI/ML &amp; Data Science</span></div>
            <div class="pf-snap-row"><span class="pf-snap-k">cgpa</span><span class="pf-snap-v" style="color:#7dd3fc;font-size:16px;">{_esc(PROFILE['cgpa'])}</span></div>
            <div class="pf-snap-row"><span class="pf-snap-k">leadership</span><span class="pf-snap-v" style="color:#c7d2fe;">VP – AIML Wing</span></div>
            <div class="pf-snap-row"><span class="pf-snap-k">seeking</span><span class="pf-snap-v" style="color:#6ee7b7;">Internships / Entry-Level</span></div>
            <div class="pf-snap-box">
              <p class="pf-snap-box-title">Learning &amp; Building</p>
              <div class="pf-tag-wrap">
                <span class="pf-tag">Machine Learning</span>
                <span class="pf-tag">Deep Learning</span>
                <span class="pf-tag">RAG Systems</span>
                <span class="pf-tag">Data Pipelines</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <div id="resume" style="scroll-margin-top:96px;"></div>
    """


@st.cache_data(show_spinner=False)
def build_main_sections_markup() -> str:
    # About highlight cards (NO duplicated degree/institution/duration block!)
    highlight_cards = []
    for item in HIGHLIGHTS:
        if item["is_stat"]:
            val_html = (
                f'<div id="pf-cgpa-counter" data-target="{_esc(item["value"])}" '
                f'class="pf-stat-num pf-grad-accent">{_esc(item["value"])}</div>'
            )
            extra = 'style="border-color:rgba(56,189,248,0.38);background:linear-gradient(180deg,rgba(14,165,233,0.14),rgba(11,14,24,0.72));"'
        else:
            val_html = f'<h3 class="pf-card-title" style="margin-top:16px;">{_esc(item["value"])}</h3>'
            extra = ""
        highlight_cards.append(
            f'<div class="pf-glass pf-card-pad" {extra}>'
            f'<div style="font-family:var(--font-mono);font-size:12px;color:#cbd5e1;text-transform:uppercase;letter-spacing:0.12em;">{_esc(item["label"])}</div>'
            f'{val_html}'
            f'<p style="margin:8px 0 0;font-size:14px;color:#cbd5e1;">{_esc(item["detail"])}</p></div>'
        )

    # Skills
    filter_buttons = ['<button type="button" class="pf-filter-btn active" data-filter="all">All Skills</button>']
    skill_cards = []
    for cat in SKILL_CATEGORIES:
        filter_buttons.append(
            f'<button type="button" class="pf-filter-btn" data-filter="{_esc(cat["id"])}">{_esc(cat["label"])}</button>'
        )
        chips = "".join(
            f'<div class="pf-skill-chip"><span class="pf-skill-name">{_esc(s["name"])}</span>'
            f'<span class="pf-skill-note">{_esc(s["note"])}</span></div>'
            for s in cat["skills"]
        )
        skill_cards.append(
            f'<div class="pf-glass pf-card-pad pf-skill-card" data-cat="{_esc(cat["id"])}">'
            f'<h3 class="pf-card-title">{_esc(cat["label"])}</h3>'
            f'<p style="font-family:var(--font-mono);font-size:12px;color:#cbd5e1;text-transform:uppercase;margin:6px 0 18px;">{len(cat["skills"])} {"skill" if len(cat["skills"]) == 1 else "skills"}</p>'
            f'<div class="pf-tag-wrap" style="gap:10px;">{chips}</div></div>'
        )

    # Featured RAG project
    rag = next(p for p in PROJECTS if p["featured"])
    rag_tags = "".join(f'<span class="pf-tag pf-tag-mono" style="border-color:rgba(129,140,248,0.32);background:rgba(99,102,241,0.18);">{_esc(t)}</span>' for t in rag["tech"])
    rag_feats = "".join(f"<li>{_esc(f)}</li>" for f in rag["features"])
    rag_html = f"""
    <div class="pf-glass pf-card-pad pf-rag-card">
      <div class="pf-rag-top">
        <div>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <span class="pf-eyebrow">{_esc(rag['badge'])}</span>
            <span style="font-family:var(--font-mono);font-size:13px;color:#cbd5e1;">Project {_esc(rag['index'])}</span>
          </div>
          <h3 class="pf-card-title" style="font-size:clamp(24px,2.8vw,34px);margin-top:16px;">{_esc(rag['title'])}</h3>
          <p style="font-family:var(--font-mono);font-size:13.5px;color:#bae6fd;margin:6px 0 0;">{_esc(rag['subtitle'])}</p>
          <p class="pf-card-body">{_esc(rag['description'])}</p>
          <div class="pf-tag-wrap" style="margin-top:16px;">{rag_tags}</div>
          <ul class="pf-list pf-list-2">{rag_feats}</ul>
          <div class="pf-btn-row" style="margin-top:24px;">
            <a class="pf-btn pf-btn-primary" href="{_esc(rag['github_url'])}" target="_blank" rel="noopener noreferrer">{GITHUB_SVG} GitHub Repository ↗</a>
          </div>
        </div>
        {_render_visual(rag['visual'])}
      </div>
      {_render_architecture(rag)}
    </div>
    """

    # Secondary projects
    sec_cards = []
    for p in PROJECTS:
        if p["featured"]:
            continue
        tags = "".join(f'<span class="pf-tag pf-tag-mono">{_esc(t)}</span>' for t in p["tech"])
        feats = "".join(f"<li>{_esc(f)}</li>" for f in p["features"])
        cls = "pf-list pf-list-violet" if p["accent"] == "violet" else "pf-list"
        sec_cards.append(
            f'<div class="pf-glass pf-card-pad" style="display:flex;flex-direction:column;">'
            f'{_render_visual(p["visual"])}'
            f'<div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:10px;flex-wrap:wrap;">'
            f'<span class="pf-tag pf-tag-mono" style="font-size:12px;">{_esc(p["badge"])}</span>'
            f'<span style="font-family:var(--font-mono);font-size:13px;color:#cbd5e1;">Project {_esc(p["index"])}</span></div>'
            f'<h3 class="pf-card-title" style="margin-top:14px;">{_esc(p["title"])}</h3>'
            f'<p style="font-family:var(--font-mono);font-size:13px;color:#bae6fd;margin:4px 0 0;">{_esc(p["subtitle"])}</p>'
            f'<p class="pf-card-body">{_esc(p["description"])}</p>'
            f'<div class="pf-tag-wrap" style="margin-top:16px;">{tags}</div>'
            f'<ul class="{cls}">{feats}</ul>'
            f'<div style="margin-top:auto;padding-top:22px;">'
            f'<a class="pf-btn pf-btn-secondary" href="{_esc(p["github_url"])}" target="_blank" rel="noopener noreferrer">{GITHUB_SVG} GitHub Repository ↗</a>'
            f'{_render_architecture(p)}</div></div>'
        )

    # Education (ONLY ONCE!)
    edu_areas = "".join(f'<span class="pf-tag">{_esc(a)}</span>' for a in EDUCATION["focus_areas"])

    # Certifications (no credential link buttons)
    cert_cards = "".join(
        f'<div class="pf-glass pf-card-pad" style="display:flex;flex-direction:column;justify-content:space-between;">'
        f'<div><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">'
        f'<span class="pf-tag" style="color:#c7d2fe;border-color:rgba(129,140,248,0.35);">Verified Coursework</span>'
        f'<span class="pf-tag pf-tag-mono" style="font-size:11.5px;">{_esc(c["tag"])}</span></div>'
        f'<h3 class="pf-card-title" style="margin-top:18px;">{_esc(c["title"])}</h3>'
        f'<p style="margin:8px 0 0;font-size:16px;color:#e2e8f0;">{_esc(c["issuer"])} <span style="color:#94a3b8;">· {_esc(c["platform"])}</span></p></div>'
        f'<div style="margin-top:22px;padding-top:16px;border-top:1px solid rgba(255,255,255,0.12);font-family:var(--font-mono);font-size:14px;color:#bae6fd;">📅 {_esc(c["date"])}</div></div>'
        for c in CERTIFICATIONS
    )

    # Leadership
    lead_resp = "".join(f"<li>{_esc(r)}</li>" for r in LEADERSHIP["responsibilities"])
    lead_topics = "".join(f'<div class="pf-mini-box" style="font-weight:600;color:#fff;font-size:15px;">● {_esc(t)}</div>' for t in LEADERSHIP["topics"])

    return f"""
    <section id="about" class="pf-section">
      <span class="pf-eyebrow"><span class="pf-dot"></span>About Me</span>
      <h2 class="pf-h2">Turning computer science fundamentals into practical projects.</h2>
      <p class="pf-lead">Hands-on learning across AI, data pipelines, problem solving, and campus leadership.</p>
      <div class="pf-about-grid">
        <div class="pf-glass pf-card-pad" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span style="font-family:var(--font-mono);font-size:12px;color:#7dd3fc;letter-spacing:0.14em;text-transform:uppercase;">Overview</span>
            <p class="pf-card-body" style="font-size:18px;line-height:1.82;margin-top:16px;">{_esc(PROFILE['about_paragraph'])}</p>
          </div>
          <div class="pf-mini-grid">
            <div class="pf-mini-box"><small style="font-family:var(--font-mono);color:#94a3b8;text-transform:uppercase;">Interest</small><div style="color:#fff;font-weight:600;margin-top:4px;">AI, ML &amp; Data Science</div></div>
            <div class="pf-mini-box"><small style="font-family:var(--font-mono);color:#94a3b8;text-transform:uppercase;">Hands-On</small><div style="color:#fff;font-weight:600;margin-top:4px;">Python, SQL &amp; Pipelines</div></div>
            <div class="pf-mini-box"><small style="font-family:var(--font-mono);color:#94a3b8;text-transform:uppercase;">Approach</small><div style="color:#fff;font-weight:600;margin-top:4px;">Learn by Building</div></div>
          </div>
        </div>
        <div class="pf-stats-grid">{"".join(highlight_cards)}</div>
      </div>
    </section>

    <section id="skills" class="pf-section">
      <span class="pf-eyebrow"><span class="pf-dot"></span>Technical Skills</span>
      <h2 class="pf-h2">Tools, languages, and foundations I work with.</h2>
      <p class="pf-lead">Technical skills built through coursework, self-study, and hands-on student projects.</p>
      <div class="pf-filter-bar" role="tablist" aria-label="Filter skills">{"".join(filter_buttons)}</div>
      <div class="pf-skills-grid">{"".join(skill_cards)}</div>
    </section>

    <section id="projects" class="pf-section">
      <span class="pf-eyebrow"><span class="pf-dot"></span>Student Projects</span>
      <h2 class="pf-h2">Practical projects I've built.</h2>
      <p class="pf-lead">Hands-on builds developed as a student spanning local Retrieval-Augmented Generation, predictive ML diagnostics, and data analytics pipelines.</p>
      {rag_html}
      <div class="pf-projects-grid">{"".join(sec_cards)}</div>
    </section>

    <section id="education" class="pf-section">
      <span class="pf-eyebrow"><span class="pf-dot"></span>Education</span>
      <h2 class="pf-h2">Academic foundation in Computer Science &amp; AI.</h2>
      <p class="pf-lead">Building strong theoretical and practical engineering mastery.</p>
      <div class="pf-edu-wrap">
        <div class="pf-edu-line" aria-hidden="true"></div>
        <div class="pf-edu-node" aria-hidden="true"></div>
        <div class="pf-glass pf-card-pad">
          <div class="pf-edu-flex">
            <div>
              <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
                <span class="pf-eyebrow">{_esc(EDUCATION['status'])}</span>
                <span class="pf-tag pf-tag-mono">{_esc(EDUCATION['period'])}</span>
              </div>
              <h3 class="pf-card-title" style="font-size:clamp(24px,2.8vw,32px);">{_esc(EDUCATION['institution'])}</h3>
              <p style="font-size:18px;font-weight:600;color:#bae6fd;margin:10px 0 4px;">{_esc(EDUCATION['degree'])}</p>
              <p style="font-size:17.5px;color:#f1f5f9;margin:0 0 8px;">{_esc(EDUCATION['branch'])}</p>
              <p style="font-size:14.5px;color:#cbd5e1;margin:0;">📍 {_esc(EDUCATION['location'])}</p>
            </div>
            <div class="pf-cgpa-box">
              <div style="font-family:var(--font-mono);font-size:12px;color:#bae6fd;letter-spacing:0.14em;text-transform:uppercase;">CGPA</div>
              <div class="pf-stat-num pf-grad-accent" style="margin:6px 0 0;">{_esc(EDUCATION['cgpa'])}</div>
            </div>
          </div>
          <div class="pf-tag-wrap" style="margin-top:24px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.12);">{edu_areas}</div>
        </div>
      </div>
    </section>

    <section id="certifications" class="pf-section">
      <span class="pf-eyebrow"><span class="pf-dot"></span>Certifications</span>
      <h2 class="pf-h2">Continuous learning &amp; verified coursework.</h2>
      <p class="pf-lead">Structured programs completed across AI, data analysis, Python development, and core algorithms.</p>
      <div class="pf-certs-grid">{cert_cards}</div>
    </section>

    <section id="leadership" class="pf-section">
      <span class="pf-eyebrow"><span class="pf-dot"></span>Leadership &amp; Community</span>
      <h2 class="pf-h2">Leading peer learning in AI/ML &amp; DSA.</h2>
      <p class="pf-lead">Contributing to the campus technical ecosystem through workshops and hands-on sessions.</p>
      <div class="pf-glass pf-card-pad" style="border-color:rgba(167,139,250,0.32);">
        <div class="pf-lead-grid">
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
              <span class="pf-tag" style="border-color:rgba(167,139,250,0.4);background:rgba(139,92,246,0.18);color:#ede9fe;">Active Role</span>
              <span class="pf-tag pf-tag-mono">{_esc(LEADERSHIP['duration'])}</span>
              <span class="pf-tag pf-tag-mono">{_esc(LEADERSHIP['location'])}</span>
            </div>
            <h3 class="pf-card-title" style="font-size:clamp(24px,2.6vw,32px);">{_esc(LEADERSHIP['role'])}</h3>
            <p style="font-size:18px;font-weight:600;color:#bae6fd;margin:6px 0 0;">{_esc(LEADERSHIP['organization'])}</p>
            <ul class="pf-list pf-list-violet">{lead_resp}</ul>
          </div>
          <div style="padding:20px;border-radius:18px;border:1px solid rgba(255,255,255,0.12);background:rgba(0,0,0,0.28);">
            <div style="font-family:var(--font-mono);font-size:12px;color:#cbd5e1;letter-spacing:0.14em;text-transform:uppercase;margin-bottom:14px;">Key Initiatives</div>
            <div style="display:grid;gap:10px;">{lead_topics}</div>
          </div>
        </div>
      </div>
    </section>

    <section id="contact" class="pf-section" style="padding-bottom:28px;">
      <span class="pf-eyebrow"><span class="pf-dot"></span>Contact</span>
      <h2 class="pf-h2">Let's build something meaningful together.</h2>
      <p class="pf-lead">Seeking internship and entry-level opportunities in Software Engineering, AI/ML, and Data Science — always glad to connect and learn.</p>
      <div class="pf-contact-grid">
        <div class="pf-contact-row">
          <div>
            <small style="font-family:var(--font-mono);color:#94a3b8;text-transform:uppercase;">Email</small><br/>
            <a href="mailto:{_esc(PROFILE['email'])}">{_esc(PROFILE['email'])}</a>
          </div>
          <button id="pf-copy-email" type="button" class="pf-copy-btn" data-email="{_esc(PROFILE['email'])}">Copy Email</button>
        </div>
        <div class="pf-contact-row">
          <div>
            <small style="font-family:var(--font-mono);color:#94a3b8;text-transform:uppercase;">Phone</small><br/>
            <a href="{_esc(PROFILE['phone_href'])}">{_esc(PROFILE['phone'])}</a>
          </div>
          <div style="display:flex;gap:8px;">
            <a class="pf-icon-btn" href="{_esc(PROFILE['github_url'])}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">{GITHUB_SVG}</a>
            <a class="pf-icon-btn" href="{_esc(PROFILE['linkedin_url'])}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">{LINKEDIN_SVG}</a>
          </div>
        </div>
      </div>
    </section>
    """


@st.cache_data(show_spinner=False)
def build_footer_markup() -> str:
    return f"""
    <footer class="pf-footer">
      <div>© 2026 {_esc(PROFILE['name'])}. Built with Python, Streamlit, custom HTML/CSS &amp; JavaScript.</div>
      <div style="display:flex;gap:18px;align-items:center;">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
    """


# --- Render Page ---
st.html(PORTFOLIO_CSS)
st.html(build_top_markup())

# Native, reliable Resume Download + lazy inline preview
resume_bytes = load_resume_bytes(str(RESUME_PATH))
with st.container(horizontal=True, vertical_alignment="center"):
    if resume_bytes:
        st.download_button(
            label="Download Resume (PDF)",
            data=resume_bytes,
            file_name=PROFILE["resume_filename"],
            mime="application/pdf",
            icon=":material/download:",
        )
    else:
        st.info("Add your PDF to `portfolio/assets/resume.pdf` to enable downloads.")

    st.link_button(
        "Email Me",
        url=f"mailto:{PROFILE['email']}",
        icon=":material/mail:",
    )

if resume_bytes:
    preview_exp = st.expander(
        "Preview Resume PDF",
        icon=":material/description:",
        on_change="rerun",
    )
    if preview_exp.open:
        with preview_exp:
            st.iframe(RESUME_PATH, height=760)

# Main portfolio sections
st.html(build_main_sections_markup())

# Native batched Contact Form (transparent mailto composer, zero keystroke reruns)
with st.form("contact_form"):
    st.markdown("### Compose a message")
    st.caption("Submitting generates a pre-filled email draft link — no third-party form backend.")
    col1, col2 = st.columns(2)
    with col1:
        sender_name = st.text_input("Name", placeholder="Your name")
    with col2:
        sender_email = st.text_input("Email", placeholder="you@company.com")
    subject = st.text_input(
        "Subject",
        placeholder="Software Engineering Internship / Collaboration",
    )
    message = st.text_area(
        "Message",
        placeholder="Tell me about the role, project, or opportunity...",
        height=120,
    )
    submitted = st.form_submit_button("Prepare Email Draft", icon=":material/send:")

if submitted:
    final_subject = subject.strip() or f"Portfolio Inquiry from {sender_name.strip() or 'Visitor'}"
    body = (
        f"Hi Eswar,\n\n{message.strip()}\n\n---\n"
        f"Name: {sender_name.strip()}\nEmail: {sender_email.strip()}"
    )
    mailto_href = f"mailto:{PROFILE['email']}?subject={quote(final_subject)}&body={quote(body)}"
    st.success(f"Draft ready for {PROFILE['email']}. Click below to open your email app.")
    st.link_button("Open in Email App", url=mailto_href, icon=":material/open_in_new:")

# Footer + client-side interactivity JS
st.html(build_footer_markup() + INTERACTIVE_JS, unsafe_allow_javascript=True)
