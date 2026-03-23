import React from 'react';

export default function HashMapPanel({ order, map, lastOp }) {
  return (
    <div style={styles.wrap}>
      <div style={styles.header}>
        <span style={styles.type}>unordered_map</span>
        <span style={styles.typeParam}>&lt;string, Node*&gt;</span>
      </div>
      <div style={styles.tableHeader}>
        <span>key</span>
        <span>value</span>
        <span>node ptr</span>
        <span>position</span>
      </div>
      <div style={styles.rows}>
        {order.length === 0 && (
          <div style={styles.empty}>// empty map</div>
        )}
        {order.map((key, i) => {
          const isHit = lastOp?.key === key && lastOp?.type === 'hit';
          const isNew = lastOp?.key === key && (lastOp?.type === 'put' || lastOp?.type === 'update');
          const isLRU = i === order.length - 1;
          const isMRU = i === 0;
          return (
            <div
              key={key}
              style={{
                ...styles.row,
                background: isHit
                  ? 'rgba(0,229,160,0.07)'
                  : isNew
                  ? 'rgba(77,159,255,0.06)'
                  : 'transparent',
                borderLeft: isHit
                  ? '2px solid var(--green)'
                  : isNew
                  ? '2px solid var(--blue)'
                  : '2px solid transparent',
                animation: (isHit || isNew) ? 'fadeSlideIn 0.3s ease' : undefined,
              }}
            >
              <span style={{ color: isHit ? 'var(--green)' : isNew ? 'var(--blue)' : 'var(--text)' }}>
                "{key}"
              </span>
              <span style={{ color: 'var(--amber)', fontWeight: 500 }}>
                {map[key]}
              </span>
              <span style={{ color: 'var(--text3)', fontSize: '11px' }}>
                0x{(0xDEAD + i * 0x10).toString(16).toUpperCase()}
              </span>
              <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                {isMRU && <Badge label="MRU" color="var(--green)" />}
                {isLRU && order.length > 1 && <Badge label="LRU" color="var(--red)" />}
                {!isMRU && !isLRU && (
                  <span style={{ color: 'var(--text3)', fontSize: '10px' }}>idx[{i}]</span>
                )}
              </div>
            </div>
          );
        })}
        {lastOp?.type === 'miss' && (
          <div style={{ ...styles.row, background: 'rgba(255,77,106,0.06)', borderLeft: '2px solid var(--red)' }}>
            <span style={{ color: 'var(--red)' }}>"{lastOp.key}"</span>
            <span style={{ color: 'var(--red)', fontSize: '11px' }}>— not found</span>
            <span style={{ color: 'var(--text3)', fontSize: '11px' }}>nullptr</span>
            <Badge label="MISS" color="var(--red)" />
          </div>
        )}
      </div>
    </div>
  );
}

function Badge({ label, color }) {
  return (
    <span style={{
      fontSize: '9px',
      fontWeight: 700,
      letterSpacing: '0.1em',
      color,
      border: `1px solid ${color}`,
      borderRadius: '3px',
      padding: '1px 5px',
      opacity: 0.85,
    }}>
      {label}
    </span>
  );
}

const styles = {
  wrap: {
    background: 'var(--bg2)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    overflow: 'hidden',
  },
  header: {
    padding: '10px 16px',
    borderBottom: '1px solid var(--border)',
    fontSize: '12px',
  },
  type: {
    color: 'var(--blue)',
    fontWeight: 500,
  },
  typeParam: {
    color: 'var(--text2)',
  },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr 1fr',
    padding: '6px 16px',
    fontSize: '10px',
    letterSpacing: '0.08em',
    color: 'var(--text3)',
    borderBottom: '1px solid var(--border)',
    textTransform: 'uppercase',
  },
  rows: {
    maxHeight: '220px',
    overflowY: 'auto',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr 1fr',
    padding: '9px 16px',
    fontSize: '12px',
    borderBottom: '1px solid var(--border)',
    alignItems: 'center',
    transition: 'background 0.3s',
  },
  empty: {
    padding: '20px 16px',
    color: 'var(--text3)',
    fontSize: '12px',
  },
};
