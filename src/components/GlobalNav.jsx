import React, { useState, useEffect } from 'react';
import { Search, Briefcase, Menu, X, ChevronRight } from 'lucide-react';
import { NAV_ITEMS, PROFILE, EDUCATION } from '../data/portfolio';
import './GlobalNav.css';

export default function GlobalNav({ onOpenSearch, onOpenContact, onOpenSpec }) {
  const [activeFlyout, setActiveFlyout] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setActiveFlyout(null);
        setMobileOpen(false);
        onOpenSearch();
      }
      if (e.key === 'Escape') {
        setActiveFlyout(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onOpenSearch]);

  const handleLinkClick = (link) => {
    setActiveFlyout(null);
    setMobileOpen(false);
    if (link.action === 'open-contact') {
      onOpenContact();
      return;
    }
    if (link.action === 'spec-tasksphere') {
      onOpenSpec('tasksphere');
      return;
    }
    if (link.action === 'spec-codemind') {
      onOpenSpec('codemind');
      return;
    }
    if (link.action === 'spec-mcdm') {
      onOpenSpec('mcdm');
      return;
    }
    if (link.href) {
      const target = document.querySelector(link.href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeNavObj = NAV_ITEMS.find((n) => n.id === activeFlyout);

  return (
    <>
      <header
        className="globalnav-wrapper no-print"
        onMouseLeave={() => setActiveFlyout(null)}
      >
        <nav className="globalnav" aria-label="Global navigation">
          <div className="globalnav-inner">
            <a
              href="#overview"
              className="globalnav-brand"
              aria-label={PROFILE.name}
              onClick={() => setActiveFlyout(null)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="2.5"
                  y="2.5"
                  width="19"
                  height="19"
                  rx="5.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
                <path
                  d="M14.5 8.5H10.5C9.4 8.5 8.5 9.4 8.5 10.5V13.5C8.5 14.6 9.4 15.5 10.5 15.5H14.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <circle cx="15.5" cy="12" r="1.4" fill="#2997ff" />
              </svg>
            </a>

            <ul className="globalnav-list">
              {NAV_ITEMS.map((item) => (
                <li
                  key={item.id}
                  className="globalnav-item"
                  onMouseEnter={() => setActiveFlyout(item.id)}
                >
                  <a
                    href={item.href}
                    className={`globalnav-link ${
                      activeFlyout === item.id ? 'is-active' : ''
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick({ href: item.href });
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="globalnav-actions">
              <button
                type="button"
                className="globalnav-icon-btn"
                onClick={onOpenSearch}
                aria-label="Search portfolio (Ctrl+K)"
                title="Spotlight Search (⌘K)"
              >
                <Search size={15} strokeWidth={1.75} />
              </button>
              <button
                type="button"
                className="globalnav-icon-btn"
                onClick={onOpenContact}
                aria-label="Open Resume and Contact"
                title="Resume & Contact"
              >
                <Briefcase size={15} strokeWidth={1.75} />
              </button>
              <button
                type="button"
                className="globalnav-icon-btn globalnav-mobile-toggle"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Apple-style Translucent Flyout Curtain */}
        <div
          className={`globalnav-flyout ${activeNavObj ? 'is-open' : ''}`}
          aria-hidden={!activeNavObj}
        >
          {activeNavObj && (
            <div className="globalnav-flyout-inner">
              <div className="flyout-col">
                <span className="flyout-eyebrow">Explore {activeNavObj.label}</span>
                <p className="flyout-summary">{activeNavObj.summary}</p>
                <div className="flyout-links">
                  {activeNavObj.links.map((lnk) => (
                    <button
                      key={lnk.label}
                      type="button"
                      className="flyout-link-btn"
                      onClick={() => handleLinkClick(lnk)}
                    >
                      <span>{lnk.label}</span>
                      <ChevronRight size={14} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flyout-meta">
                <span className="flyout-eyebrow">Profile Quick Look</span>
                <div className="flyout-meta-card">
                  <strong>{PROFILE.name}</strong>
                  <span>
                    {EDUCATION.degree} · {EDUCATION.shortInstitution}
                  </span>
                  <span className="flyout-meta-highlight">{PROFILE.availability}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {activeNavObj && (
          <div
            className="globalnav-backdrop"
            onMouseEnter={() => setActiveFlyout(null)}
          />
        )}
      </header>

      {/* Mobile Fullscreen Drawer */}
      <div className={`mobile-drawer no-print ${mobileOpen ? 'is-open' : ''}`}>
        <div className="mobile-drawer-list">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="mobile-drawer-link"
              onClick={() => handleLinkClick({ href: item.href })}
            >
              <span>{item.label}</span>
              <ChevronRight size={18} className="mobile-chevron" />
            </button>
          ))}
        </div>
        <div className="mobile-drawer-footer">
          <button
            type="button"
            className="apple-btn apple-btn-primary apple-btn-sm"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact();
            }}
          >
            Resume & Contact
          </button>
        </div>
      </div>

      {/* Apple India style Announcement Ribbon */}
      <div className="promo-ribbon no-print">
        <p className="promo-ribbon-text">
          {EDUCATION.degree} at {EDUCATION.institution} ({EDUCATION.duration}) ·{' '}
          {PROFILE.availability}.{' '}
          <button
            type="button"
            className="promo-ribbon-link"
            onClick={onOpenContact}
          >
            View Resume Specs <ChevronRight size={13} />
          </button>
        </p>
      </div>
    </>
  );
}

