import React, { useState } from 'react';
import { Sparkles, FileCode2, Send, ExternalLink, Database } from 'lucide-react';
import codemindPrism from '../assets/codemind-prism.jpg';
import { PROJECTS } from '../data/portfolio';
import { useReveal } from '../hooks/useScrollReveal';
import './CodeMindHero.css';

const PRESET_QUERIES = [
  {
    id: 'q1',
    prompt: 'How does CodeMind safeguard uploaded code files before FAISS indexing?',
    chunks: [
      {
        file: 'backend/ingest_pipeline.py',
        score: '0.94',
        snippet: 'validate_mime_and_size(file, max_mb=10) -> RecursiveCharacterTextSplitter(chunk_size=800)',
      },
      {
        file: 'backend/vector_store.py',
        score: '0.89',
        snippet: 'FAISS.from_documents(chunks, embeddings).save_local(PERSIST_DIR)',
      },
    ],
    answer:
      'Uploaded files pass FastAPI boundary validation (extension allowlist, size limit, and structured error responses) before LangChain chunks the text into overlapping blocks, computes vector embeddings, and persists the FAISS index locally.',
  },
  {
    id: 'q2',
    prompt: 'Explain the TaskSphere multi-tenant RBAC and Neon Postgres boundary.',
    chunks: [
      {
        file: 'server/middleware/clerkRbac.ts',
        score: '0.96',
        snippet: 'const { orgId, orgRole } = getAuth(req); enforceRole(orgRole, requiredPermission)',
      },
      {
        file: 'server/prisma/schema.prisma',
        score: '0.91',
        snippet: 'model Task { id String @id; orgId String; status TaskStatus; @@index([orgId]) }',
      },
    ],
    answer:
      'Clerk Organizations injects verified orgId and role claims per request. Express RBAC middleware authorizes operations before Prisma scopes every Neon PostgreSQL read/write to that tenant.',
  },
  {
    id: 'q3',
    prompt: 'How are Fuzzy AHP weights combined with XGBoost in MCDM Phone Ranking?',
    chunks: [
      {
        file: 'ml/fuzzy_ahp.py',
        score: '0.93',
        snippet: 'weights = compute_fuzzy_pairwise_weights(user_priorities, sentiment_scores)',
      },
      {
        file: 'ml/ranker.py',
        score: '0.88',
        snippet: 'latent_specs = autoencoder.encode(X_norm); final_rank = xgb_ranker.predict(features)',
      },
    ],
    answer:
      'User priority sliders generate Fuzzy AHP criterion weights, fused with NLP review sentiment and autoencoder-compressed device specifications, then calibrated by XGBoost to produce personalized phone rankings.',
  },
];

export default function CodeMindHero({ onOpenSpec }) {
  const [sectionRef, isVisible] = useReveal(0.1);
  const [activeQuery, setActiveQuery] = useState(PRESET_QUERIES[0]);
  const [customInput, setCustomInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = customInput.trim();
    if (!q) return;
    const lower = q.toLowerCase();
    if (lower.includes('rbac') || lower.includes('task') || lower.includes('clerk')) {
      setActiveQuery({ ...PRESET_QUERIES[1], prompt: q });
    } else if (lower.includes('phone') || lower.includes('mcdm') || lower.includes('xgb')) {
      setActiveQuery({ ...PRESET_QUERIES[2], prompt: q });
    } else {
      setActiveQuery({ ...PRESET_QUERIES[0], prompt: q });
    }
    setCustomInput('');
  };

  return (
    <section
      id="codemind"
      ref={sectionRef}
      className={`codemind-hero apple-section-gap reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="codemind-bg" aria-hidden="true">
        <img src={codemindPrism} alt="" className="codemind-bg-img" />
        <div className="codemind-bg-overlay" />
      </div>

      <div className="codemind-header">
        <span className="codemind-eyebrow">{PROJECTS.codemind.eyebrow}</span>
        <h2 className="apple-headline codemind-title">{PROJECTS.codemind.title}</h2>
        <p className="apple-subhead codemind-gradient-sub">
          <span className="apple-intelligence-gradient">Built for Context-Aware RAG.</span>
        </p>
        <p className="codemind-stack">{PROJECTS.codemind.stackLine}</p>

        <div className="cta-row codemind-cta">
          <button
            type="button"
            className="apple-btn apple-btn-primary"
            onClick={() => onOpenSpec('codemind')}
          >
            Pipeline &amp; Specs
          </button>
          <button
            type="button"
            className="apple-btn apple-btn-outline-dark"
            onClick={() => onOpenSpec('codemind')}
          >
            Demo &amp; GitHub
            <ExternalLink size={15} />
          </button>
        </div>
      </div>

      {/* Interactive RAG Simulator HUD */}
      <div className="codemind-lab">
        <div className="rag-hud">
          <div className="rag-hud-top">
            <div className="rag-badge">
              <Sparkles size={13} />
              <span>Interactive RAG Retrieval Lab</span>
            </div>
            <div className="rag-metrics">
              <span>
                <Database size={12} /> FAISS Local Vector Store
              </span>
              <span>Top-K: 2 Chunks</span>
            </div>
          </div>

          <div className="rag-presets">
            {PRESET_QUERIES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`rag-preset-pill ${activeQuery.id === item.id ? 'active' : ''}`}
                onClick={() => setActiveQuery(item)}
              >
                Query {idx + 1}:{' '}
                {idx === 0
                  ? 'FAISS & File Safeguards'
                  : idx === 1
                    ? 'TaskSphere RBAC'
                    : 'MCDM Fuzzy AHP'}
              </button>
            ))}
          </div>

          <form className="rag-input-row" onSubmit={handleSubmit}>
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Ask about FAISS chunking, FastAPI error handling, RBAC, or MCDM..."
              aria-label="Ask CodeMind RAG simulator"
            />
            <button type="submit" aria-label="Run similarity retrieval">
              <Send size={14} />
              <span>Retrieve</span>
            </button>
          </form>

          <div className="rag-output-grid">
            <div className="rag-chunks-col">
              <span className="rag-col-label">FAISS Similarity Matches</span>
              {activeQuery.chunks.map((chunk) => (
                <div key={chunk.file} className="rag-chunk-card">
                  <div className="rag-chunk-head">
                    <span className="rag-file">
                      <FileCode2 size={13} /> {chunk.file}
                    </span>
                    <span className="rag-score">cos {chunk.score}</span>
                  </div>
                  <code>{chunk.snippet}</code>
                </div>
              ))}
            </div>

            <div className="rag-answer-col">
              <span className="rag-col-label">Grounded Synthesis</span>
              <p className="rag-active-prompt">“{activeQuery.prompt}”</p>
              <p className="rag-answer-text">{activeQuery.answer}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

