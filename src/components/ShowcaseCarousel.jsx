import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { DEEP_DIVE_CHAPTERS } from '../data/portfolio';
import { useReveal } from '../hooks/useScrollReveal';
import './ShowcaseCarousel.css';

export default function ShowcaseCarousel({ onOpenSpec }) {
  const [ref, isVisible] = useReveal(0.1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  const count = DEEP_DIVE_CHAPTERS.length;

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [playing, count]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  const openChapterSpec = (id) => {
    if (id.includes('rbac') || id.includes('inngest')) onOpenSpec('tasksphere');
    else if (id.includes('rag')) onOpenSpec('codemind');
    else if (id.includes('mcdm')) onOpenSpec('mcdm');
    else {
      const el = document.getElementById('competitive');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="chapters"
      ref={ref}
      className={`showcase-section apple-section-gap reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="showcase-heading-wrap">
        <h3 className="apple-headline showcase-heading">Engineering Chapters.</h3>
        <p className="showcase-sub">
          Inside the architecture, algorithms, and design choices behind each build.
        </p>
      </div>

      <div className="carousel-viewport">
        <div
          className="carousel-track"
          style={{
            transform: `translate3d(calc(-${activeIndex} * (var(--slide-w) + 16px)), 0, 0)`,
          }}
        >
          {DEEP_DIVE_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={chapter.id}
                className={`carousel-slide ${isActive ? 'is-active' : ''}`}
                style={{ background: chapter.accent }}
                onClick={() => setActiveIndex(idx)}
              >
                <div className="slide-content">
                  <span className="slide-tag">{chapter.tag}</span>
                  <h4 className="apple-headline slide-title">{chapter.title}</h4>
                  <p className="slide-desc">{chapter.description}</p>
                  <div className="slide-bottom">
                    <div className="slide-metrics">
                      {chapter.metrics.map((m) => (
                        <span key={m} className="slide-metric-pill">
                          {m}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="apple-btn apple-btn-primary apple-btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        openChapterSpec(chapter.id);
                      }}
                    >
                      Inspect Architecture
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="carousel-arrow carousel-arrow-left"
          onClick={goPrev}
          aria-label="Previous engineering chapter"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          className="carousel-arrow carousel-arrow-right"
          onClick={goNext}
          aria-label="Next engineering chapter"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="carousel-controls">
        <div className="carousel-dots" role="tablist" aria-label="Chapter slides">
          {DEEP_DIVE_CHAPTERS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Slide ${idx + 1}: ${c.title}`}
              className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>

        <button
          type="button"
          className="carousel-play-btn"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause auto-advance' : 'Play auto-advance'}
          title={playing ? 'Pause' : 'Play'}
        >
          {playing ? <Pause size={12} /> : <Play size={12} />}
        </button>
      </div>
    </section>
  );
}

