import React from 'react';

const TYPE_META = {
  hit:    { label: 'HIT',    color: 'var(--green)', bg: 'rgba(0,229,160,0.06)' },
  miss:   { label: 'MISS',   color: 'var(--red)',   bg: 'rgba(255,77,106,0.05)' },
  put:    { label: 'INSERT', color: 'var(--blue)',  bg: 'rgba(77,159,255,0.05)' },
  update: { label: 'UPDATE', color: 'var(--cyan)',  bg: 'rgba(0,212,255,0.05)' },
  evict:  { label: 'EVICT',  color: 'var(--amber)', bg: 'rgba(255,179,71,0.05)' },
};

export default function OperationLog({ log }) {
  return (
    <div style={styles.wrap}>
      <div style={styles.header}>
        <span style={{ color: 'var(--text2)', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          operation log
        </span>
        <span style={{ color: 'var(--text3)', fontSize: '10px' }}>
          {log.length} entries
        </span>
      </div>
      <div style={styles.entries}>
        {log.length === 0 && (
          <div style={styles.empty}>
            <span style={{ color: 'var(--text3)' }}>{'>'}</span>
            <span style={{ color: 'var(--text3)', animation: 'blink 1s step-end infinite', marginLeft: '2px' }}>█</span>
          </div>
        )}
        {log.map((entry, i) => {
          const meta = TYPE_META[entry.type] || TYPE_META.put;
          return (
            <div
              key={entry.ts + '-' + i}
              style={{
                ...styles.entry,
                background: i === 0 ? meta.bg : 'transparent',
                animation: i === 0 ? 'fadeSlideIn 0.25s ease' : undefined,
              }}
            >
              <span style={{ color: 'var(--text3)', fontSize: '10px', minWidth: '28px' }}>
                {log.length - i}
              </span>
              <span style={{
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: meta.color,
                minWidth: '52px',
              }}>
                {meta.label}
              </span>
              <span style={{ color: 'var(--text2)', fontSize: '10px', minWidth: '36px' }}>
                {entry.op}
              </span>
              <span style={{ color: 'var(--text)', fontSize: '11px', flex: 1 }}>
                <span style={{ color: 'var(--amber)' }}>"{entry.key}"</span>
                {entry.val !== null && entry.val !== undefined && (
                  <span style={{ color: 'var(--text2)' }}> → {entry.val}</span>
                )}
                {entry.evicted && (
                  <span style={{ color: 'var(--red)', fontSize: '10px' }}>
                    &nbsp;&nbsp;evicted "{entry.evicted}"
                  </span>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    background: 'var(--bg2)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    padding: '10px 16px',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  entries: {
    maxHeight: '200px',
    overflowY: 'auto',
    fontFamily: 'var(--mono)',
  },
  entry: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '7px 16px',
    borderBottom: '1px solid rgba(28,42,58,0.5)',
    transition: 'background 0.3s',
  },
  empty: {
    padding: '20px 16px',
    display: 'flex',
    alignItems: 'center',
  },
};
