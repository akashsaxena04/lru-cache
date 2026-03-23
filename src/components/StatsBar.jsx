import React from 'react';

export default function StatsBar({ stats, capacity, currentSize }) {
  const hitRate = stats.ops > 0 ? ((stats.hits / stats.ops) * 100).toFixed(1) : null;
  const fillPct = capacity > 0 ? (currentSize / capacity) * 100 : 0;

  return (
    <div style={styles.wrap}>
      <StatCard label="Cache Hits" value={stats.hits} color="var(--green)" />
      <Divider />
      <StatCard label="Cache Misses" value={stats.misses} color="var(--red)" />
      <Divider />
      <StatCard label="Hit Rate" value={hitRate !== null ? hitRate + '%' : '—'} color="var(--blue)" />
      <Divider />
      <StatCard label="Total Ops" value={stats.ops} color="var(--text2)" />
      <Divider />
      <div style={styles.fillCard}>
        <div style={styles.fillLabel}>Cache Fill</div>
        <div style={styles.fillBar}>
          <div style={{
            ...styles.fillInner,
            width: fillPct + '%',
            background: fillPct >= 100
              ? 'var(--red)'
              : fillPct >= 70
              ? 'var(--amber)'
              : 'var(--green)',
            boxShadow: fillPct >= 100
              ? '0 0 8px rgba(255,77,106,0.5)'
              : fillPct >= 70
              ? '0 0 8px rgba(255,179,71,0.4)'
              : '0 0 8px rgba(0,229,160,0.4)',
          }} />
        </div>
        <div style={styles.fillCount}>
          {currentSize}/{capacity}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div style={styles.card}>
      <div style={{ ...styles.cardVal, color }}>{value}</div>
      <div style={styles.cardLabel}>{label}</div>
    </div>
  );
}

function Divider() {
  return <div style={{ width: '1px', background: 'var(--border)', alignSelf: 'stretch' }} />;
}

const styles = {
  wrap: {
    background: 'var(--bg2)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
  },
  card: {
    flex: 1,
    padding: '14px 20px',
    textAlign: 'center',
  },
  cardVal: {
    fontSize: '22px',
    fontWeight: 700,
    lineHeight: 1,
    marginBottom: '4px',
  },
  cardLabel: {
    fontSize: '10px',
    color: 'var(--text3)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  fillCard: {
    flex: 1.5,
    padding: '14px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
  },
  fillLabel: {
    fontSize: '10px',
    color: 'var(--text3)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  fillBar: {
    width: '100%',
    height: '4px',
    background: 'var(--bg3)',
    borderRadius: '2px',
    overflow: 'hidden',
  },
  fillInner: {
    height: '100%',
    borderRadius: '2px',
    transition: 'width 0.4s ease, background 0.3s',
  },
  fillCount: {
    fontSize: '12px',
    color: 'var(--text2)',
    fontWeight: 500,
  },
};
