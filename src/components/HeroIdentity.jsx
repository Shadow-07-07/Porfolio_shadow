import React from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import heroTitanium from '../assets/hero-titanium.jpg';
import { PROFILE, EDUCATION } from '../data/portfolio';
import { useScrollProgress } from '../hooks/useScrollReveal';
import './HeroIdentity.css';

export default function HeroIdentity({ onOpenContact }) {
  const scrollY = useScrollProgress();
  const imageOffset = Math.min(scrollY * 0.14, 64);

  const scrollToProjects = () => {
    const el = document.getElementById('tasksphere');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="overview" className="hero-identity apple-section-gap">
      <div className="hero-identity-content">
        <span className="hero-identity-eyebrow">{PROFILE.name}</span>
        <h1 className="apple-headline hero-identity-title">
          Full-Stack Systems.
          <br />
          Applied Intelligence.
        </h1>
        <p className="apple-subhead hero-identity-subhead">
          {PROFILE.subhead}
        </p>

        <div className="cta-row hero-identity-cta">
          <button
            type="button"
            className="apple-btn apple-btn-primary"
            onClick={scrollToProjects}
          >
            Explore Projects
          </button>
          <button
            type="button"
            className="apple-btn apple-btn-outline-dark"
            onClick={onOpenContact}
          >
            Resume &amp; Contact
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>

      <div
        className="hero-identity-stage"
        style={{ transform: `translate3d(0, ${imageOffset}px, 0)` }}
      >
        <img
          src={heroTitanium}
          alt="Minimalist brushed black titanium and optical glass studio hardware render"
          className="hero-identity-image"
        />
        <div className="hero-identity-vignette" aria-hidden="true" />
      </div>

      <div className="hero-identity-strip">
        <a href="#competitive" className="hero-stat-pill">
          <span className="hero-stat-dot dot-gold" />
          <strong>3★ CodeChef</strong>
          <span>1637 Rating</span>
          <ChevronRight size={13} />
        </a>
        <a href="#competitive" className="hero-stat-pill">
          <span className="hero-stat-dot dot-green" />
          <strong>Codeforces Pupil</strong>
          <span>1344 Rating</span>
          <ChevronRight size={13} />
        </a>
        <a href="#competitive" className="hero-stat-pill">
          <span className="hero-stat-dot dot-blue" />
          <strong>LeetCode</strong>
          <span>150+ Solved</span>
          <ChevronRight size={13} />
        </a>
        <a href="#education" className="hero-stat-pill">
          <span className="hero-stat-dot dot-silver" />
          <strong>{EDUCATION.shortInstitution}</strong>
          <span>CGPA {EDUCATION.cgpa}</span>
          <ChevronRight size={13} />
        </a>
      </div>
    </section>
  );
}

