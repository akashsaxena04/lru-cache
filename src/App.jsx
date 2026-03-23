import React from 'react';
import { useLRUCache } from './useLRUCache';
import DLLVisualizer from './components/DLLVisualizer';
import HashMapPanel from './components/HashMapPanel';
import OperationLog from './components/OperationLog';
import StatsBar from './components/StatsBar';
import ControlPanel from './components/ControlPanel';
import CodePanel from './components/CodePanel';
import './App.css';

export default function App() {
  const cache = useLRUCache(5);

  return (
    <div className="app-root">
      {/* animated grid background */}
      <div className="grid-bg" aria-hidden="true" />

      <div className="app-inner">
        {/* ── HEADER ── */}
        <header className="header">
          <div className="header-left">
            <div className="header-badge">
              <span className="dot green" />
              <span className="dot amber" />
              <span className="dot red" />
            </div>
            <div>
              <h1 className="title">LRU Cache <span className="title-accent">Visualizer</span></h1>
              <p className="subtitle">HashMap + Doubly Linked List &nbsp;·&nbsp; O(1) get &amp; put &nbsp;·&nbsp; C++ Implementation</p>
            </div>
          </div>
          <div className="header-right">
            <div className="complexity-chip">
              <span className="chip-label">time</span>
              <span className="chip-val">O(1)</span>
            </div>
            <div className="complexity-chip">
              <span className="chip-label">space</span>
              <span className="chip-val">O(n)</span>
            </div>
            <a
              href="https://leetcode.com/problems/lru-cache/"
              target="_blank"
              rel="noopener noreferrer"
              className="lc-link"
            >
              LeetCode #146 ↗
            </a>
          </div>
        </header>

        {/* ── CONTROLS ── */}
        <ControlPanel
          onGet={cache.get}
          onPut={cache.put}
          onReset={cache.reset}
          capacity={cache.capacity}
          onCapacityChange={cache.changeCapacity}
        />

        {/* ── STATS ── */}
        <StatsBar
          stats={cache.stats}
          capacity={cache.capacity}
          currentSize={cache.order.length}
        />

        {/* ── DLL PANEL ── */}
        <div className="section-card">
          <div className="section-header">
            <div className="section-title-row">
              <span className="section-icon" style={{ background: 'rgba(0,229,160,0.1)', color: 'var(--green)' }}>⛓</span>
              <span className="section-title">Doubly Linked List</span>
              <span className="section-sub">head ← MRU … LRU → tail</span>
            </div>
            <div className="node-legend">
              <LegendDot color="var(--green)" label="MRU" />
              <LegendDot color="var(--amber)" label="mid" />
              <LegendDot color="var(--red)" label="LRU / next evict" />
            </div>
          </div>
          <div className="section-body">
            <DLLVisualizer order={cache.order} map={cache.map} lastOp={cache.lastOp} />
          </div>
        </div>

        {/* ── BOTTOM GRID ── */}
        <div className="bottom-grid">
          <div className="section-card">
            <div className="section-header">
              <div className="section-title-row">
                <span className="section-icon" style={{ background: 'rgba(77,159,255,0.1)', color: 'var(--blue)' }}>⌗</span>
                <span className="section-title">HashMap</span>
                <span className="section-sub">unordered_map&lt;string, Node*&gt;</span>
              </div>
            </div>
            <div className="section-body no-pad">
              <HashMapPanel order={cache.order} map={cache.map} lastOp={cache.lastOp} />
            </div>
          </div>

          <div className="section-card">
            <div className="section-header">
              <div className="section-title-row">
                <span className="section-icon" style={{ background: 'rgba(255,179,71,0.1)', color: 'var(--amber)' }}>≡</span>
                <span className="section-title">Operation Log</span>
              </div>
            </div>
            <div className="section-body no-pad">
              <OperationLog log={cache.log} />
            </div>
          </div>
        </div>

        {/* ── CODE ── */}
        <CodePanel />

        {/* ── FOOTER ── */}
        <footer className="footer">
          <span>Built with React &nbsp;·&nbsp; LRU Cache Visualizer &nbsp;·&nbsp; Data Structures Portfolio</span>
        </footer>
      </div>
    </div>
  );
}

function LegendDot({ color, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '10px', color: 'var(--text3)' }}>
      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: color, boxShadow: `0 0 6px ${color}` }} />
      {label}
    </div>
  );
}
