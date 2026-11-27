import React, { useState, useMemo } from 'react';
import {
  SlidersHorizontal,
  Trophy,
  Cpu,
  GraduationCap,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import mcdmPhones from '../assets/mcdm-phones.jpg';
import {
  PROJECTS,
  ACHIEVEMENTS,
  SKILL_GROUPS,
  EDUCATION,
  PROFILE,
} from '../data/portfolio';
import { useReveal } from '../hooks/useScrollReveal';
import './PromoGrid.css';

const SAMPLE_PHONES = [
  {
    name: 'Nova Pro Max',
    specs: { camera: 95, battery: 82, perf: 94 },
    sentiment: 0.91,
  },
  {
    name: 'Apex Ultra',
    specs: { camera: 84, battery: 96, perf: 89 },
    sentiment: 0.88,
  },
  {
    name: 'Core X1 Flagship',
    specs: { camera: 80, battery: 85, perf: 97 },
    sentiment: 0.86,
  },
];

export default function PromoGrid({ onOpenSpec, onOpenContact, onShowToast }) {
  const [gridRef, isVisible] = useReveal(0.08);
  const [weights, setWeights] = useState({ camera: 40, battery: 35, perf: 25 });
  const [activeSkillId, setActiveSkillId] = useState('dataml');

  const rankedPhones = useMemo(() => {
    const sum = weights.camera + weights.battery + weights.perf || 1;
    const wCam = weights.camera / sum;
    const wBat = weights.battery / sum;
    const wPerf = weights.perf / sum;

    return [...SAMPLE_PHONES]
      .map((phone) => {
        const objective =
          phone.specs.camera * wCam +
          phone.specs.battery * wBat +
          phone.specs.perf * wPerf;
        // Simulated Fuzzy AHP + Sentiment + XGBoost calibration
        const fused = objective * 0.78 + phone.sentiment * 100 * 0.22;
        return { ...phone, score: fused.toFixed(1) };
      })
      .sort((a, b) => Number(b.score) - Number(a.score));
  }, [weights]);

  const activeSkill =
    SKILL_GROUPS.find((g) => g.id === activeSkillId) || SKILL_GROUPS[0];

  const handleProfileClick = (item) => {
    const url = PROFILE.links[item.urlKey];
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onShowToast(
        `${item.platform}: ${item.rank} (${item.metric}) — Add your profile URL in src/data/portfolio.js`
      );
    }
  };

  return (
    <section
      ref={gridRef}
      className={`promo-grid apple-section-gap reveal ${isVisible ? 'is-visible' : ''}`}
    >
      {/* Tile 1: MCDM Phone Ranking System (Light + Studio Render) */}
      <article id="mcdm" className="promo-tile tile-light tile-mcdm">
        <div className="tile-header">
          <span className="tile-eyebrow">{PROJECTS.mcdm.eyebrow}</span>
          <h3 className="apple-headline tile-title">MCDM Phone Ranking</h3>
          <p className="apple-subhead tile-subhead">
            Fuzzy AHP, Autoencoders &amp; XGBoost.
            <br />
            Personalized weights meet review sentiment.
          </p>
          <div className="cta-row tile-cta">
            <button
              type="button"
              className="apple-btn apple-btn-primary apple-btn-sm"
              onClick={() => onOpenSpec('mcdm')}
            >
              Inspect Pipeline
            </button>
            <button
              type="button"
              className="apple-btn apple-btn-outline-light apple-btn-sm"
              onClick={() => setWeights({ camera: 40, battery: 35, perf: 25 })}
            >
              Reset Weights
            </button>
          </div>
        </div>

        <div className="mcdm-stage">
          <img
            src={mcdmPhones}
            alt="Natural titanium smartphones studio backdrop"
            className="mcdm-bg-img"
          />

          <div className="mcdm-widget">
            <div className="mcdm-widget-head">
              <span>
                <SlidersHorizontal size={13} /> User Priority Weights
              </span>
              <span className="mcdm-badge">XGBoost Calibrated</span>
            </div>

            <div className="mcdm-sliders">
              <label>
                <span>Camera ({weights.camera}%)</span>
                <input
                  type="range"
                  min="10"
                  max="80"
                  value={weights.camera}
                  onChange={(e) =>
                    setWeights((w) => ({ ...w, camera: Number(e.target.value) }))
                  }
                />
              </label>
              <label>
                <span>Battery ({weights.battery}%)</span>
                <input
                  type="range"
                  min="10"
                  max="80"
                  value={weights.battery}
                  onChange={(e) =>
                    setWeights((w) => ({ ...w, battery: Number(e.target.value) }))
                  }
                />
              </label>
              <label>
                <span>Performance ({weights.perf}%)</span>
                <input
                  type="range"
                  min="10"
                  max="80"
                  value={weights.perf}
                  onChange={(e) =>
                    setWeights((w) => ({ ...w, perf: Number(e.target.value) }))
                  }
                />
              </label>
            </div>

            <div className="mcdm-ranking-list">
              {rankedPhones.map((phone, idx) => (
                <div key={phone.name} className="mcdm-rank-row">
                  <span className="mcdm-rank-num">#{idx + 1}</span>
                  <span className="mcdm-phone-name">{phone.name}</span>
                  <span className="mcdm-phone-score">{phone.score} pts</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Tile 2: Competitive Programming (Dark) */}
      <article id="competitive" className="promo-tile tile-dark tile-cp">
        <div className="tile-header">
          <span className="tile-eyebrow dark">
            <Trophy size={13} /> Competitive Programming
          </span>
          <h3 className="apple-headline tile-title dark">Algorithmic Precision</h3>
          <p className="apple-subhead tile-subhead dark">
            Tested across rated arenas in C++ and Data Structures &amp; Algorithms.
          </p>
        </div>

        <div className="cp-cards-stack">
          {ACHIEVEMENTS.map((item) => (
            <button
              key={item.platform}
              type="button"
              className="cp-metric-card"
              onClick={() => handleProfileClick(item)}
            >
              <div className="cp-card-left">
                <span
                  className="cp-ring"
                  style={{
                    borderColor: item.accent,
                    boxShadow: `0 0 18px ${item.accent}44`,
                  }}
                >
                  <span
                    className="cp-ring-dot"
                    style={{ backgroundColor: item.accent }}
                  />
                </span>
                <div>
                  <strong className="cp-platform">{item.platform}</strong>
                  <span className="cp-rank">{item.rank}</span>
                </div>
              </div>
              <div className="cp-card-right">
                <strong className="cp-metric">{item.metric}</strong>
                <span className="cp-unit">
                  {item.unit} <ExternalLink size={11} />
                </span>
              </div>
            </button>
          ))}
        </div>

        <p className="cp-footnote">
          Strengthening time &amp; space complexity intuition across graphs, DP, greedy, and trees.
        </p>
      </article>

      {/* Tile 3: Technical Stack (Dark Titanium Tile) */}
      <article id="stack" className="promo-tile tile-charcoal tile-stack">
        <div className="tile-header">
          <span className="tile-eyebrow dark">
            <Cpu size={13} /> Technical Stack
          </span>
          <h3 className="apple-headline tile-title dark">Full-Stack &amp; ML Core</h3>
          <p className="apple-subhead tile-subhead dark">
            Select a domain to inspect languages, tools, and frameworks.
          </p>
        </div>

        <div className="stack-explorer">
          <div className="stack-tabs" role="tablist" aria-label="Skill categories">
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeSkillId === group.id}
                className={`stack-tab ${activeSkillId === group.id ? 'active' : ''}`}
                onClick={() => setActiveSkillId(group.id)}
              >
                {group.title}
              </button>
            ))}
          </div>

          <div className="stack-detail-panel" role="tabpanel">
            <div className="stack-detail-top">
              <strong>{activeSkill.title}</strong>
              <span className="stack-badge">{activeSkill.badge}</span>
            </div>
            <p className="stack-detail-desc">{activeSkill.detail}</p>
            <div className="stack-pills">
              {activeSkill.items.map((skill) => (
                <span key={skill} className="stack-skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Tile 4: Education & Core Strengths (Crisp Ivory Light) */}
      <article id="education" className="promo-tile tile-ivory tile-edu">
        <div className="tile-header">
          <span className="tile-eyebrow">
            <GraduationCap size={14} /> Education
          </span>
          <h3 className="apple-headline tile-title">{EDUCATION.shortInstitution}</h3>
          <p className="apple-subhead tile-subhead">
            {EDUCATION.degree}
            <br />
            {EDUCATION.duration} · CGPA {EDUCATION.cgpa}
          </p>
          <div className="cta-row tile-cta">
            <button
              type="button"
              className="apple-btn apple-btn-primary apple-btn-sm"
              onClick={onOpenContact}
            >
              View Full Resume
            </button>
            <button
              type="button"
              className="apple-inline-link"
              onClick={onOpenContact}
            >
              Contact Info <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <div className="edu-bento-card">
          <div className="edu-row">
            <span className="edu-label">Institution</span>
            <strong>{EDUCATION.institution}</strong>
          </div>
          <div className="edu-row">
            <span className="edu-label">Core Foundations</span>
            <div className="edu-tags">
              {EDUCATION.coreSubjects.map((sub) => (
                <span key={sub} className="edu-tag">
                  {sub}
                </span>
              ))}
            </div>
          </div>
          <div className="edu-row">
            <span className="edu-label">
              <Sparkles size={12} /> Strengths
            </span>
            <p className="edu-strengths">{EDUCATION.strengths.join(' · ')}</p>
          </div>
        </div>
      </article>
    </section>
  );
}

