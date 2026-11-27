import React, { useState } from 'react';
import { ChevronDown, Mail, Phone, Copy, ArrowUpRight } from 'lucide-react';
import { PROFILE, EDUCATION } from '../data/portfolio';
import './AppleFooter.css';

export default function AppleFooter({ onOpenSpec, onOpenContact, onCopyText }) {
  const [openCol, setOpenCol] = useState(null);

  const columns = [
    {
      id: 'projects',
      title: 'Featured Projects',
      items: [
        { label: 'TaskSphere SaaS', onClick: () => onOpenSpec('tasksphere') },
        { label: 'CodeMind RAG AI', onClick: () => onOpenSpec('codemind') },
        { label: 'MCDM Phone Ranking', onClick: () => onOpenSpec('mcdm') },
        { label: 'Engineering Chapters', href: '#chapters' },
      ],
    },
    {
      id: 'capabilities',
      title: 'Capabilities',
      items: [
        { label: 'React 19 & Frontend', href: '#stack' },
        { label: 'Node, Express & FastAPI', href: '#stack' },
        { label: 'Postgres, MySQL & MongoDB', href: '#stack' },
        { label: 'LangChain, FAISS & PyTorch', href: '#stack' },
      ],
    },
    {
      id: 'competitive',
      title: 'Competitive Coding',
      items: [
        { label: 'CodeChef · 3★ (1637)', href: '#competitive' },
        { label: 'Codeforces · Pupil (1344)', href: '#competitive' },
        { label: 'LeetCode · 150+ Solved', href: '#competitive' },
        { label: 'C++ DSA & Complexity', href: '#stack' },
      ],
    },
    {
      id: 'education',
      title: 'Education',
      items: [
        { label: EDUCATION.shortInstitution, href: '#education' },
        { label: 'B.Tech CSE (2023 – 2027)', href: '#education' },
        { label: `CGPA ${EDUCATION.cgpa}`, href: '#education' },
        { label: 'Printable CV Sheet', onClick: onOpenContact },
      ],
    },
    {
      id: 'connect',
      title: 'Direct Connect',
      items: [
        { label: 'Email Chandra', onClick: () => onCopyText(PROFILE.email, 'Email copied') },
        { label: 'Phone / WhatsApp', onClick: () => onCopyText(PROFILE.phone, 'Phone copied') },
        { label: 'Resume & Inquiry Drawer', onClick: onOpenContact },
      ],
    },
  ];

  const handleNav = (item) => {
    if (item.onClick) {
      item.onClick();
      return;
    }
    if (item.href) {
      const target = document.querySelector(item.href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer id="contact" className="apple-footer no-print">
      <div className="apple-footer-inner">
        {/* Direct Contact Callout Card */}
        <div className="footer-contact-strip">
          <div>
            <span className="footer-contact-eyebrow">{PROFILE.availability}</span>
            <h3 className="apple-headline footer-contact-title">
              Let’s build reliable, intelligent software together.
            </h3>
          </div>
          <div className="footer-contact-actions">
            <a
              href={`mailto:${PROFILE.email}`}
              className="apple-btn apple-btn-primary apple-btn-sm"
            >
              <Mail size={14} /> Email Me
            </a>
            <button
              type="button"
              className="apple-btn apple-btn-outline-light apple-btn-sm"
              onClick={() => onCopyText(PROFILE.email, 'Email copied to clipboard')}
            >
              <Copy size={13} /> Copy Email
            </button>
            <button
              type="button"
              className="apple-btn apple-btn-outline-light apple-btn-sm"
              onClick={() => onCopyText(PROFILE.phone, 'Phone copied to clipboard')}
            >
              <Phone size={13} /> {PROFILE.phone}
            </button>
            <button
              type="button"
              className="apple-inline-link"
              onClick={onOpenContact}
            >
              Open Resume Sheet <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        {/* Apple India style Footnotes */}
        <section className="footer-footnotes" aria-label="Technical footnotes">
          <ol>
            <li>
              <strong>TaskSphere</strong> interactive simulator demonstrates the multi-tenant Clerk
              Organizations workflow, Kanban progression, Inngest overdue job triggers, and threaded
              comment architecture built with React 19, Redux Toolkit, Express, Prisma, and Neon
              PostgreSQL.
            </li>
            <li>
              <strong>CodeMind</strong> RAG simulator models document validation safeguards,
              LangChain text chunking, dense embeddings, and local FAISS similarity retrieval running
              on React and FastAPI.
            </li>
            <li>
              <strong>MCDM Phone Ranking</strong> priority tuner demonstrates personalized
              multi-criteria weight scoring combining smartphone specs, NLP review sentiment, Fuzzy
              AHP, autoencoder representation learning, and XGBoost refinement.
            </li>
            <li>
              All academic credentials, ratings (CodeChef 1637 3★, Codeforces 1344 Pupil, LeetCode
              150+ problems), and project specifications reflect the verified resume of{' '}
              {PROFILE.name}. External profile and live deployment URLs can be customized in{' '}
              <code>src/data/portfolio.js</code>.
            </li>
          </ol>
        </section>

        {/* 5-Column Directory */}
        <nav className="footer-directory" aria-label="Portfolio directory">
          {columns.map((col) => {
            const isOpen = openCol === col.id;
            return (
              <div key={col.id} className={`footer-col ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="footer-col-heading"
                  onClick={() => setOpenCol(isOpen ? null : col.id)}
                  aria-expanded={isOpen}
                >
                  <span>{col.title}</span>
                  <ChevronDown size={14} className="footer-col-chevron" />
                </button>
                <ul className="footer-col-list">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        className="footer-link-btn"
                        onClick={() => handleNav(item)}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>

        {/* Bottom Legal / Region Strip */}
        <div className="footer-bottom">
          <p className="footer-more-ways">
            Reach out directly at{' '}
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> or call{' '}
            <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>{PROFILE.phone}</a>.
          </p>
          <div className="footer-legal-row">
            <span>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
            <span className="footer-locale">India · English</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

