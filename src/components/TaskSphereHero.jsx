import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  MessageSquare,
  Zap,
  ChevronRight,
  ArrowRight,
  Lock,
  ExternalLink,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { useReveal } from '../hooks/useScrollReveal';
import './TaskSphereHero.css';

const INITIAL_WORKSPACES = {
  core: {
    name: 'Acme Cloud Org',
    plan: 'Clerk Multi-Tenant',
    tasks: [
      {
        id: 'TS-101',
        title: 'Clerk Org RBAC middleware',
        status: 'done',
        overdue: false,
        assignee: 'Chandra',
        comments: ['Verified orgId scoping on Prisma queries.', 'Zero cross-tenant leakage in tests.'],
      },
      {
        id: 'TS-104',
        title: 'Inngest overdue cron trigger',
        status: 'progress',
        overdue: true,
        assignee: 'Chandra',
        comments: ['Neon DB index added on due_date column.'],
      },
      {
        id: 'TS-109',
        title: 'Threaded comment Optimistic UI',
        status: 'todo',
        overdue: false,
        assignee: 'Elena',
        comments: ['Uses Redux Toolkit entity adapter.'],
      },
      {
        id: 'TS-112',
        title: 'Vercel edge cache headers',
        status: 'done',
        overdue: false,
        assignee: 'Rohan',
        comments: ['Configured stale-while-revalidate.'],
      },
    ],
  },
  mlops: {
    name: 'AI Vector Studio',
    plan: 'Clerk Multi-Tenant',
    tasks: [
      {
        id: 'TS-201',
        title: 'Prisma schema migration v3',
        status: 'done',
        overdue: false,
        assignee: 'Chandra',
        comments: ['Deployed cleanly on Neon PostgreSQL.'],
      },
      {
        id: 'TS-205',
        title: 'Kanban drag state sync',
        status: 'progress',
        overdue: false,
        assignee: 'Chandra',
        comments: ['Synced with Redux Toolkit slice.'],
      },
      {
        id: 'TS-208',
        title: 'Webhook retry dead-letter queue',
        status: 'todo',
        overdue: true,
        assignee: 'Maya',
        comments: ['Needs Inngest backoff step.'],
      },
    ],
  },
};

const COLUMNS = [
  { key: 'todo', label: 'Backlog' },
  { key: 'progress', label: 'In Progress' },
  { key: 'done', label: 'Done' },
];

export default function TaskSphereHero({ onOpenSpec, onShowToast }) {
  const [sectionRef, isVisible] = useReveal(0.1);
  const [workspaces, setWorkspaces] = useState(INITIAL_WORKSPACES);
  const [activeOrg, setActiveOrg] = useState('core');
  const [role, setRole] = useState('Admin');
  const [selectedTaskId, setSelectedTaskId] = useState('TS-104');
  const [commentInput, setCommentInput] = useState('');
  const [inngestLog, setInngestLog] = useState(
    'Inngest Event Bus idle · Monitoring Neon PostgreSQL due dates'
  );

  const currentOrg = workspaces[activeOrg];

  const stats = useMemo(() => {
    const total = currentOrg.tasks.length;
    const done = currentOrg.tasks.filter((t) => t.status === 'done').length;
    const overdue = currentOrg.tasks.filter((t) => t.overdue && t.status !== 'done').length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { total, done, overdue, pct };
  }, [currentOrg]);

  const selectedTask =
    currentOrg.tasks.find((t) => t.id === selectedTaskId) || currentOrg.tasks[0];

  const advanceTask = (taskId) => {
    const order = ['todo', 'progress', 'done'];
    setWorkspaces((prev) => {
      const org = prev[activeOrg];
      const nextTasks = org.tasks.map((t) => {
        if (t.id !== taskId) return t;
        const idx = order.indexOf(t.status);
        const nextStatus = order[(idx + 1) % order.length];
        return { ...t, status: nextStatus };
      });
      return { ...prev, [activeOrg]: { ...org, tasks: nextTasks } };
    });
  };

  const triggerInngestSweep = () => {
    if (role !== 'Admin') {
      onShowToast('RBAC Guard: Only Clerk Organization Admins can dispatch Inngest sweeps.');
      return;
    }
    const overdueCount = currentOrg.tasks.filter(
      (t) => t.overdue && t.status !== 'done'
    ).length;
    setInngestLog(
      `Inngest event "tasks/overdue.scan" executed · Flagged ${overdueCount} overdue item(s) in ${currentOrg.name}`
    );
    onShowToast(`Inngest sweep completed: ${overdueCount} overdue task(s) flagged.`);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentInput.trim() || !selectedTask) return;
    const text = commentInput.trim();
    setWorkspaces((prev) => {
      const org = prev[activeOrg];
      const nextTasks = org.tasks.map((t) =>
        t.id === selectedTask.id ? { ...t, comments: [...t.comments, text] } : t
      );
      return { ...prev, [activeOrg]: { ...org, tasks: nextTasks } };
    });
    setCommentInput('');
  };

  return (
    <section
      id="tasksphere"
      ref={sectionRef}
      className={`tasksphere-hero apple-section-gap reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="tasksphere-header">
        <span className="tasksphere-eyebrow">{PROJECTS.tasksphere.eyebrow}</span>
        <h2 className="apple-headline tasksphere-title">{PROJECTS.tasksphere.title}</h2>
        <p className="apple-subhead tasksphere-tagline">{PROJECTS.tasksphere.tagline}</p>
        <p className="tasksphere-stack">{PROJECTS.tasksphere.stackLine}</p>

        <div className="cta-row tasksphere-cta">
          <button
            type="button"
            className="apple-btn apple-btn-primary"
            onClick={() => onOpenSpec('tasksphere')}
          >
            Architecture &amp; Specs
          </button>
          <button
            type="button"
            className="apple-btn apple-btn-outline-light"
            onClick={() => onOpenSpec('tasksphere')}
          >
            Demo &amp; GitHub
            <ExternalLink size={15} />
          </button>
        </div>
      </div>

      {/* Interactive Apple Studio Display Window */}
      <div className="tasksphere-device-frame">
        <div className="mac-window">
          <div className="mac-toolbar">
            <div className="mac-traffic-lights" aria-hidden="true">
              <span className="tl-red" />
              <span className="tl-yellow" />
              <span className="tl-green" />
            </div>

            <div className="mac-org-switch">
              <button
                type="button"
                className={`org-pill ${activeOrg === 'core' ? 'active' : ''}`}
                onClick={() => {
                  setActiveOrg('core');
                  setSelectedTaskId('TS-104');
                }}
              >
                Acme Cloud Org
              </button>
              <button
                type="button"
                className={`org-pill ${activeOrg === 'mlops' ? 'active' : ''}`}
                onClick={() => {
                  setActiveOrg('mlops');
                  setSelectedTaskId('TS-205');
                }}
              >
                AI Vector Studio
              </button>
            </div>

            <div className="mac-rbac-switch" role="group" aria-label="RBAC Role Switcher">
              <ShieldCheck size={14} />
              <span>RBAC:</span>
              {['Admin', 'Member'].map((r) => (
                <button
                  key={r}
                  type="button"
                  className={`rbac-pill ${role === r ? 'active' : ''}`}
                  onClick={() => setRole(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Dashboard Telemetry Strip */}
          <div className="ts-telemetry-bar">
            <div className="ts-progress-wrap">
              <div className="ts-progress-labels">
                <strong>Workspace Completion</strong>
                <span>
                  {stats.done}/{stats.total} Tasks ({stats.pct}%)
                </span>
              </div>
              <div className="ts-progress-track">
                <div className="ts-progress-fill" style={{ width: `${stats.pct}%` }} />
              </div>
            </div>

            <div className="ts-telemetry-actions">
              <span className={`ts-overdue-badge ${stats.overdue > 0 ? 'warn' : 'clear'}`}>
                <AlertTriangle size={13} />
                {stats.overdue} Overdue
              </span>
              <button
                type="button"
                className={`ts-inngest-btn ${role !== 'Admin' ? 'restricted' : ''}`}
                onClick={triggerInngestSweep}
              >
                {role === 'Admin' ? <Zap size={13} /> : <Lock size={13} />}
                Run Inngest Sweep
              </button>
            </div>
          </div>

          <div className="ts-workspace-body">
            {/* Interactive Kanban Board */}
            <div className="ts-kanban-grid">
              {COLUMNS.map((col) => {
                const colTasks = currentOrg.tasks.filter((t) => t.status === col.key);
                return (
                  <div key={col.key} className="ts-column">
                    <div className="ts-column-header">
                      <span>{col.label}</span>
                      <span className="ts-count">{colTasks.length}</span>
                    </div>
                    <div className="ts-cards">
                      {colTasks.map((task) => (
                        <div
                          key={task.id}
                          className={`ts-card ${
                            selectedTask?.id === task.id ? 'is-selected' : ''
                          }`}
                          onClick={() => setSelectedTaskId(task.id)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedTaskId(task.id);
                            }
                          }}
                        >
                          <div className="ts-card-top">
                            <span className="ts-task-id">{task.id}</span>
                            {task.overdue && task.status !== 'done' && (
                              <span className="ts-overdue-tag">Overdue</span>
                            )}
                          </div>
                          <p className="ts-task-title">{task.title}</p>
                          <div className="ts-card-footer">
                            <span className="ts-meta">
                              <MessageSquare size={12} /> {task.comments.length}
                            </span>
                            <button
                              type="button"
                              className="ts-move-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                advanceTask(task.id);
                              }}
                              title="Advance Kanban status"
                            >
                              Move <ChevronRight size={12} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Threaded Comments Inspector */}
            <aside className="ts-inspector">
              <div className="ts-inspector-head">
                <span className="ts-inspector-label">Threaded Comments</span>
                <strong>{selectedTask?.id}</strong>
              </div>
              <p className="ts-inspector-title">{selectedTask?.title}</p>
              <div className="ts-comments-list">
                {selectedTask?.comments.map((c, idx) => (
                  <div key={idx} className="ts-comment-bubble">
                    <span className="ts-comment-author">
                      {idx === 0 ? selectedTask.assignee : 'Reviewer'}
                    </span>
                    <p>{c}</p>
                  </div>
                ))}
              </div>
              <form className="ts-comment-form" onSubmit={handleAddComment}>
                <input
                  type="text"
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  placeholder="Add threaded comment..."
                  aria-label="Add threaded comment"
                />
                <button type="submit" aria-label="Post comment">
                  <ArrowRight size={14} />
                </button>
              </form>
            </aside>
          </div>

          <div className="mac-statusbar">
            <span className="status-dot" />
            <span>{inngestLog}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

