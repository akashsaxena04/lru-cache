import React, { useEffect, useRef } from 'react';

const NODE_COLORS = {
  0: { border: '#00e5a0', bg: 'rgba(0,229,160,0.08)', text: '#00e5a0', label: 'MRU', glow: '0 0 16px rgba(0,229,160,0.5)' },
  1: { border: '#00b87a', bg: 'rgba(0,184,122,0.06)', text: '#00b87a', label: '' },
  mid: { border: '#243447', bg: 'rgba(22,31,46,0.8)', text: '#5e7a90', label: '' },
  lru: { border: '#ff4d6a', bg: 'rgba(255,77,106,0.08)', text: '#ff4d6a', label: 'LRU', glow: '0 0 14px rgba(255,77,106,0.45)' },
};

function getNodeStyle(index, total) {
  if (total === 1) return NODE_COLORS[0];
  if (index === 0) return NODE_COLORS[0];
  if (index === 1 && total > 2) return NODE_COLORS[1];
  if (index === total - 1) return NODE_COLORS.lru;
  return NODE_COLORS.mid;
}

export default function DLLVisualizer({ order, map, lastOp }) {
  const prevOrderRef = useRef([]);

  useEffect(() => {
    prevOrderRef.current = order;
  });

  if (order.length === 0) {
    return (
      <div style={styles.emptyWrap}>
        <div style={styles.emptyText}>// cache is empty</div>
        <div style={styles.emptyHint}>insert a key to begin visualization</div>
      </div>
    );
  }

  return (
    <div style={styles.wrap}>
      {/* HEAD sentinel */}
      <Sentinel label="HEAD" />

      <Arrow />

      {order.map((key, i) => {
        const isNew = lastOp && (lastOp.key === key) && (lastOp.type === 'put' || lastOp.type === 'update' || lastOp.type === 'hit');
        const isEvicting = lastOp && lastOp.evicted === key;
        const style = getNodeStyle(i, order.length);
        return (
          <React.Fragment key={key}>
            <DLLNode
              k={key}
              v={map[key]}
              style={style}
              isNew={isNew}
              isEvicting={isEvicting}
              index={i}
            />
            {i < order.length - 1 && <Arrow />}
          </React.Fragment>
        );
      })}

      <Arrow />

      {/* TAIL sentinel */}
      <Sentinel label="TAIL" />
    </div>
  );
}

function DLLNode({ k, v, style, isNew, isEvicting, index }) {
  const animation = isNew
    ? 'popIn 0.4s cubic-bezier(0.175,0.885,0.32,1.275) forwards'
    : isEvicting
    ? 'evictPulse 0.6s ease forwards'
    : undefined;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      flexShrink: 0,
    }}>
      {style.label && (
        <div style={{
          fontSize: '9px',
          letterSpacing: '0.12em',
          color: style.text,
          marginBottom: '5px',
          textTransform: 'uppercase',
          fontWeight: 700,
          opacity: 0.9,
        }}>
          {style.label}
        </div>
      )}
      {!style.label && <div style={{ height: '19px' }} />}

      <div style={{
        width: '68px',
        height: '80px',
        border: `1.5px solid ${isEvicting ? '#ff4d6a' : style.border}`,
        background: isEvicting ? 'rgba(255,77,106,0.1)' : style.bg,
        borderRadius: '10px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: isEvicting ? '0 0 18px rgba(255,77,106,0.5)' : (isNew ? style.glow : undefined),
        animation,
        transition: 'border-color 0.3s, background 0.3s',
        position: 'relative',
      }}>
        {/* prev pointer */}
        <div style={{ fontSize: '9px', color: 'var(--text3)', marginBottom: '4px' }}>
          ← prev
        </div>
        {/* value */}
        <div style={{
          fontSize: '18px',
          fontWeight: 700,
          color: isEvicting ? '#ff4d6a' : style.text,
          lineHeight: 1,
        }}>
          {v}
        </div>
        {/* key */}
        <div style={{
          fontSize: '10px',
          color: 'var(--text2)',
          marginTop: '3px',
          fontWeight: 400,
        }}>
          key={k}
        </div>
        {/* next pointer */}
        <div style={{ fontSize: '9px', color: 'var(--text3)', marginTop: '4px' }}>
          next →
        </div>
      </div>
    </div>
  );
}

function Sentinel({ label }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      flexShrink: 0,
    }}>
      <div style={{ height: '19px' }} />
      <div style={{
        width: '52px',
        height: '80px',
        border: '1px dashed var(--border2)',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '4px',
      }}>
        <div style={{ fontSize: '9px', color: 'var(--text3)', fontWeight: 700, letterSpacing: '0.1em' }}>
          {label}
        </div>
        <div style={{ fontSize: '8px', color: 'var(--text3)' }}>null</div>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '6px',
      flexShrink: 0,
      marginTop: '19px',
    }}>
      <div style={{ fontSize: '12px', color: 'var(--text3)', lineHeight: 1 }}>⟶</div>
      <div style={{ fontSize: '12px', color: 'var(--text3)', lineHeight: 1 }}>⟵</div>
    </div>
  );
}

const styles = {
  wrap: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '6px',
    overflowX: 'auto',
    paddingBottom: '8px',
    paddingTop: '4px',
  },
  emptyWrap: {
    padding: '28px 0',
    textAlign: 'center',
  },
  emptyText: {
    color: 'var(--text3)',
    fontSize: '13px',
    marginBottom: '6px',
  },
  emptyHint: {
    color: 'var(--text3)',
    fontSize: '11px',
    opacity: 0.6,
  },
};
