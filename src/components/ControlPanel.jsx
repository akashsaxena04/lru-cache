import React, { useState } from 'react';

const DEMO_STEPS = [
  { op:'PUT', k:'A', v:1 }, { op:'PUT', k:'B', v:2 },
  { op:'PUT', k:'C', v:3 }, { op:'PUT', k:'D', v:4 },
  { op:'GET', k:'A' },      { op:'PUT', k:'E', v:5 },
  { op:'GET', k:'B' },      { op:'GET', k:'C' },
  { op:'PUT', k:'F', v:6 }, { op:'GET', k:'A' },
];

export default function ControlPanel({ onGet, onPut, onReset, capacity, onCapacityChange }) {
  const [key, setKey] = useState('');
  const [val, setVal] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [demoIdx, setDemoIdx] = useState(0);

  const flash = (type) => {
    setFeedback(type);
    setTimeout(() => setFeedback(null), 700);
  };

  const handleGet = () => {
    if (!key.trim()) return;
    onGet(key.trim());
    flash('get');
  };

  const handlePut = () => {
    if (!key.trim() || val === '') return;
    onPut(key.trim(), parseInt(val) || 0);
    flash('put');
  };

  const handleDemo = () => {
    const step = DEMO_STEPS[demoIdx % DEMO_STEPS.length];
    setKey(step.k);
    if (step.op === 'PUT') { setVal(String(step.v)); onPut(step.k, step.v); flash('put'); }
    else { setVal(''); onGet(step.k); flash('get'); }
    setDemoIdx(i => i + 1);
  };

  const handleRandom = () => {
    const keys = ['X','Y','Z','P','Q','R','S','T','U','V'];
    const k = keys[Math.floor(Math.random() * keys.length)];
    const isGet = Math.random() < 0.4;
    setKey(k);
    if (isGet) { setVal(''); onGet(k); flash('get'); }
    else { const v = Math.floor(Math.random() * 99) + 1; setVal(String(v)); onPut(k, v); flash('put'); }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      if (val !== '') handlePut();
      else handleGet();
    }
  };

  const getBorderColor = () => {
    if (feedback === 'get') return 'var(--green)';
    if (feedback === 'put') return 'var(--blue)';
    return 'var(--border2)';
  };

  return (
    <div style={styles.wrap}>
      {/* Input Row */}
      <div style={{ ...styles.inputRow, borderColor: getBorderColor(), transition: 'border-color 0.3s' }}>
        <div style={styles.inputBlock}>
          <label style={styles.label}>KEY</label>
          <input
            style={styles.input}
            placeholder="e.g. A"
            value={key}
            onChange={e => setKey(e.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={6}
          />
        </div>
        <div style={styles.sep2} />
        <div style={styles.inputBlock}>
          <label style={styles.label}>VALUE</label>
          <input
            style={styles.input}
            placeholder="e.g. 42"
            value={val}
            onChange={e => setVal(e.target.value)}
            onKeyDown={handleKeyDown}
            type="number"
          />
        </div>
        <div style={styles.sep2} />
        <button style={{ ...styles.opBtn, ...styles.getBtn }} onClick={handleGet}>
          <span style={{ fontSize: '10px', display: 'block', opacity: 0.7, marginBottom: '1px' }}>O(1)</span>
          GET
        </button>
        <button style={{ ...styles.opBtn, ...styles.putBtn }} onClick={handlePut}>
          <span style={{ fontSize: '10px', display: 'block', opacity: 0.7, marginBottom: '1px' }}>O(1)</span>
          PUT
        </button>
      </div>

      {/* Bottom row */}
      <div style={styles.bottomRow}>
        <div style={styles.capControl}>
          <label style={styles.label}>CAPACITY</label>
          <div style={styles.capBtns}>
            <button style={styles.capBtn} onClick={() => onCapacityChange(capacity - 1)}>−</button>
            <span style={styles.capVal}>{capacity}</span>
            <button style={styles.capBtn} onClick={() => onCapacityChange(capacity + 1)}>+</button>
          </div>
        </div>

        <div style={styles.presets}>
          <button style={styles.presetBtn} onClick={handleDemo}>
            step demo ▶
          </button>
          <button style={styles.presetBtn} onClick={handleRandom}>
            random op ⟳
          </button>
          <button style={{ ...styles.presetBtn, color: 'var(--red)', borderColor: 'var(--red2)' }} onClick={() => { onReset(); setDemoIdx(0); }}>
            reset ✕
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    background: 'var(--bg2)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  inputRow: {
    display: 'flex',
    alignItems: 'stretch',
    border: '1px solid var(--border2)',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  inputBlock: {
    flex: 1,
    padding: '8px 14px',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
  },
  label: {
    fontSize: '9px',
    letterSpacing: '0.12em',
    color: 'var(--text3)',
    fontWeight: 700,
  },
  input: {
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: 'var(--text)',
    fontFamily: 'var(--mono)',
    fontSize: '14px',
    fontWeight: 500,
    width: '100%',
    padding: 0,
  },
  sep2: {
    width: '1px',
    background: 'var(--border)',
    alignSelf: 'stretch',
  },
  opBtn: {
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'var(--mono)',
    fontSize: '13px',
    fontWeight: 700,
    padding: '0 24px',
    letterSpacing: '0.04em',
    transition: 'background 0.15s',
  },
  getBtn: {
    background: 'rgba(0,229,160,0.1)',
    color: 'var(--green)',
    borderLeft: '1px solid var(--border)',
  },
  putBtn: {
    background: 'rgba(77,159,255,0.1)',
    color: 'var(--blue)',
    borderLeft: '1px solid var(--border)',
  },
  bottomRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '12px',
  },
  capControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  capBtns: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  capBtn: {
    width: '24px',
    height: '24px',
    background: 'var(--bg3)',
    border: '1px solid var(--border2)',
    borderRadius: '4px',
    color: 'var(--text)',
    fontFamily: 'var(--mono)',
    fontSize: '14px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    lineHeight: 1,
  },
  capVal: {
    fontSize: '16px',
    fontWeight: 700,
    color: 'var(--amber)',
    minWidth: '28px',
    textAlign: 'center',
  },
  presets: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  presetBtn: {
    background: 'none',
    border: '1px solid var(--border2)',
    borderRadius: '6px',
    color: 'var(--text2)',
    fontFamily: 'var(--mono)',
    fontSize: '11px',
    padding: '5px 12px',
    cursor: 'pointer',
    transition: 'border-color 0.15s, color 0.15s',
  },
};
