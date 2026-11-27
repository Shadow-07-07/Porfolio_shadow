import React, { useState, useCallback } from 'react';
import GlobalNav from './components/GlobalNav';
import HeroIdentity from './components/HeroIdentity';
import TaskSphereHero from './components/TaskSphereHero';
import CodeMindHero from './components/CodeMindHero';
import PromoGrid from './components/PromoGrid';
import ShowcaseCarousel from './components/ShowcaseCarousel';
import AppleFooter from './components/AppleFooter';
import {
  ProjectSpecModal,
  CommandSearchModal,
  ContactResumeModal,
} from './components/Modals';

export default function App() {
  const [specKey, setSpecKey] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(window.__appleToastTimer);
    window.__appleToastTimer = window.setTimeout(() => {
      setToast('');
    }, 3200);
  }, []);

  const copyText = useCallback(
    async (value, label) => {
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label}: ${value}`);
      } catch {
        showToast(value);
      }
    },
    [showToast]
  );

  return (
    <div className="app-shell">
      <GlobalNav
        onOpenSearch={() => setSearchOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        onOpenSpec={(key) => setSpecKey(key)}
      />

      <main>
        <HeroIdentity onOpenContact={() => setContactOpen(true)} />
        <TaskSphereHero
          onOpenSpec={(key) => setSpecKey(key)}
          onShowToast={showToast}
        />
        <CodeMindHero onOpenSpec={(key) => setSpecKey(key)} />
        <PromoGrid
          onOpenSpec={(key) => setSpecKey(key)}
          onOpenContact={() => setContactOpen(true)}
          onShowToast={showToast}
        />
        <ShowcaseCarousel onOpenSpec={(key) => setSpecKey(key)} />
      </main>

      <AppleFooter
        onOpenSpec={(key) => setSpecKey(key)}
        onOpenContact={() => setContactOpen(true)}
        onCopyText={copyText}
      />

      <ProjectSpecModal
        projectKey={specKey}
        onClose={() => setSpecKey(null)}
        onShowToast={showToast}
      />

      <CommandSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenSpec={(key) => setSpecKey(key)}
        onOpenContact={() => setContactOpen(true)}
      />

      <ContactResumeModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        onCopyText={copyText}
      />

      {toast && (
        <div className="apple-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}

