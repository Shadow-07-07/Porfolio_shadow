import React, { useEffect, useState, useMemo } from 'react';
import {
  X,
  ArrowRight,
  ExternalLink,
  Search,
  Copy,
  Mail,
  Phone,
  Printer,
  CheckCircle2,
} from 'lucide-react';
import {
  PROJECTS,
  SKILL_GROUPS,
  ACHIEVEMENTS,
  EDUCATION,
  PROFILE,
} from '../data/portfolio';
import './Modals.css';

export function ProjectSpecModal({ projectKey, onClose, onShowToast }) {
  const project = projectKey ? PROJECTS[projectKey] : null;

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const handleActionLink = (type, url) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onShowToast(
        `${project.title} ${type} URL can be linked in src/data/portfolio.js`
      );
    }
  };

  return (
    <div className="apple-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="apple-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="apple-modal-header">
          <div>
            <span className="modal-eyebrow">{project.eyebrow}</span>
            <h3 className="apple-headline modal-title">{project.title} — Tech Specs</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close tech specs"
          >
            <X size={18} />
          </button>
        </div>

        <p className="modal-stack">{project.stackLine}</p>

        {/* Architecture Flow */}
        <div className="modal-flow-section">
          <span className="modal-label">System Flow</span>
          <div className="modal-flow-chain">
            {project.architectureFlow.map((step, i) => (
              <React.Fragment key={step}>
                <span className="modal-flow-node">{step}</span>
                {i < project.architectureFlow.length - 1 && (
                  <ArrowRight size={14} className="modal-flow-arrow" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div className="modal-highlights">
          <span className="modal-label">Key Implementation Highlights</span>
          <ul>
            {project.bullets.map((b) => (
              <li key={b}>
                <CheckCircle2 size={15} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Spec Table */}
        <div className="modal-spec-grid">
          {project.specs.map((s) => (
            <div key={s.label} className="modal-spec-row">
              <span className="spec-key">{s.label}</span>
              <span className="spec-val">{s.value}</span>
            </div>
          ))}
        </div>

        <div className="modal-footer-actions">
          <button
            type="button"
            className="apple-btn apple-btn-primary apple-btn-sm"
            onClick={() => handleActionLink('Demo', project.demoUrl)}
          >
            Live Demo <ExternalLink size={14} />
          </button>
          <button
            type="button"
            className="apple-btn apple-btn-outline-light apple-btn-sm"
            onClick={() => handleActionLink('GitHub', project.githubUrl)}
          >
            GitHub Repository <ExternalLink size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function CommandSearchModal({ open, onClose, onOpenSpec, onOpenContact }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const indexItems = useMemo(() => {
    const projectEntries = Object.values(PROJECTS).map((p) => ({
      category: 'Project',
      title: p.title,
      subtitle: p.stackLine,
      run: () => onOpenSpec(p.id),
    }));

    const skillEntries = SKILL_GROUPS.map((g) => ({
      category: 'Skills',
      title: g.title,
      subtitle: g.items.join(', '),
      run: () => {
        const el = document.getElementById('stack');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const cpEntries = ACHIEVEMENTS.map((a) => ({
      category: 'Competitive',
      title: `${a.platform} — ${a.rank}`,
      subtitle: `${a.metric} ${a.unit}`,
      run: () => {
        const el = document.getElementById('competitive');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const eduEntries = [
      {
        category: 'Education & Contact',
        title: `${EDUCATION.institution} (${EDUCATION.duration})`,
        subtitle: `${EDUCATION.degree} · CGPA ${EDUCATION.cgpa}`,
        run: () => {
          const el = document.getElementById('education');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        category: 'Resume',
        title: 'Printable CV Sheet & Contact Details',
        subtitle: `${PROFILE.email} · ${PROFILE.phone}`,
        run: onOpenContact,
      },
    ];

    return [...projectEntries, ...skillEntries, ...cpEntries, ...eduEntries];
  }, [onOpenSpec, onOpenContact]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return indexItems.slice(0, 8);
    return indexItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query, indexItems]);

  if (!open) return null;

  return (
    <div className="apple-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="spotlight-card" onClick={(e) => e.stopPropagation()}>
        <div className="spotlight-input-wrap">
          <Search size={18} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, React, FastAPI, FAISS, CodeChef, IIIT Pune..."
            aria-label="Spotlight search"
          />
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close search">
            <X size={16} />
          </button>
        </div>

        <div className="spotlight-results">
          {filtered.length === 0 ? (
            <p className="spotlight-empty">No matching portfolio entries found.</p>
          ) : (
            filtered.map((item) => (
              <button
                key={`${item.category}-${item.title}`}
                type="button"
                className="spotlight-row"
                onClick={() => {
                  onClose();
                  item.run();
                }}
              >
                <div>
                  <span className="spotlight-cat">{item.category}</span>
                  <strong>{item.title}</strong>
                  <span className="spotlight-sub">{item.subtitle}</span>
                </div>
                <ArrowRight size={15} />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function ContactResumeModal({ open, onClose, onCopyText }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="apple-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="apple-modal-card resume-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="apple-modal-header">
          <div>
            <span className="modal-eyebrow">Candidate Spec Sheet</span>
            <h3 className="apple-headline modal-title">{PROFILE.name}</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn no-print"
            onClick={onClose}
            aria-label="Close resume modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="resume-contact-bar">
          <button
            type="button"
            className="contact-chip"
            onClick={() => onCopyText(PROFILE.email, 'Email copied')}
          >
            <Mail size={14} /> {PROFILE.email} <Copy size={12} />
          </button>
          <button
            type="button"
            className="contact-chip"
            onClick={() => onCopyText(PROFILE.phone, 'Phone copied')}
          >
            <Phone size={14} /> {PROFILE.phone} <Copy size={12} />
          </button>
        </div>

        <div className="resume-section-block">
          <span className="modal-label">Education</span>
          <p className="resume-edu-line">
            <strong>{EDUCATION.institution}</strong> — {EDUCATION.degree} ({EDUCATION.duration}) ·{' '}
            <strong>CGPA: {EDUCATION.cgpa}</strong>
          </p>
        </div>

        <div className="resume-section-block">
          <span className="modal-label">Technical Skills</span>
          <div className="resume-skills-compact">
            {SKILL_GROUPS.map((g) => (
              <div key={g.id}>
                <strong>{g.title}:</strong> <span>{g.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="resume-section-block">
          <span className="modal-label">Projects Summary</span>
          <div className="resume-projects-compact">
            {Object.values(PROJECTS).map((p) => (
              <div key={p.id} className="resume-proj-item">
                <strong>{p.title}</strong>
                <span>{p.stackLine}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="resume-section-block">
          <span className="modal-label">Achievements</span>
          <div className="resume-achievements-row">
            {ACHIEVEMENTS.map((a) => (
              <span key={a.platform} className="resume-ach-pill">
                {a.platform}: {a.rank} ({a.metric})
              </span>
            ))}
          </div>
        </div>

        <div className="modal-footer-actions no-print">
          <a href={`mailto:${PROFILE.email}`} className="apple-btn apple-btn-primary apple-btn-sm">
            <Mail size={14} /> Send Email
          </a>
          <button
            type="button"
            className="apple-btn apple-btn-outline-light apple-btn-sm"
            onClick={() => window.print()}
          >
            <Printer size={14} /> Print / Save Resume PDF
          </button>
        </div>
      </div>
    </div>
  );
}

