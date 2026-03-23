import React, { useState } from 'react';

const CPP_CODE = `// ── LRU Cache — C++ (HashMap + Doubly Linked List) ──────────────

struct Node {
    string key;
    int    value;
    Node  *prev, *next;
    Node(string k, int v)
        : key(k), value(v), prev(nullptr), next(nullptr) {}
};

class LRUCache {
private:
    int   capacity;
    unordered_map<string, Node*> map;   // O(1) lookup
    Node *head, *tail;                  // sentinel nodes

    void remove(Node* node) {           // O(1) unlink
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }

    void insertFront(Node* node) {      // O(1) push MRU
        node->next       = head->next;
        node->prev       = head;
        head->next->prev = node;
        head->next       = node;
    }

public:
    LRUCache(int cap) : capacity(cap) {
        head = new Node("", 0);         // dummy head
        tail = new Node("", 0);         // dummy tail
        head->next = tail;
        tail->prev = head;
    }

    int get(string key) {               // O(1) amortized
        if (!map.count(key)) return -1; // MISS
        Node* node = map[key];
        remove(node);
        insertFront(node);              // promote to MRU
        return node->value;             // HIT ✓
    }

    void put(string key, int value) {   // O(1) amortized
        if (map.count(key)) {
            remove(map[key]);
            delete map[key];
        } else if ((int)map.size() == capacity) {
            Node* lru = tail->prev;     // evict LRU
            map.erase(lru->key);
            remove(lru);
            delete lru;
        }
        Node* node = new Node(key, value);
        insertFront(node);
        map[key] = node;
    }

    ~LRUCache() {
        Node* cur = head;
        while (cur) {
            Node* next = cur->next;
            delete cur;
            cur = next;
        }
    }
};`;

function tokenize(code) {
  const keywords = ['struct','class','private','public','int','void','string','bool','nullptr','new','delete','while','if','return'];
  const types = ['Node','LRUCache','unordered_map'];

  return code.split('\n').map((line, li) => {
    // comments
    if (line.trim().startsWith('//')) {
      return <div key={li} style={{ color: '#3a5a70', fontStyle: 'italic' }}>{line}</div>;
    }
    // simple token coloring
    const parts = [];
    let rest = line;
    let key = 0;

    // We do a simple regex-based pass
    const tokenRegex = /(".*?"|\/\/.*$|[a-zA-Z_]\w*|[0-9]+|[{}();,<>*&=!+\-[\]:.])/g;
    let last = 0;
    let m;
    while ((m = tokenRegex.exec(line)) !== null) {
      if (m.index > last) parts.push(<span key={key++} style={{ color: '#c2d4e0' }}>{line.slice(last, m.index)}</span>);
      const tok = m[0];
      if (tok.startsWith('//')) {
        parts.push(<span key={key++} style={{ color: '#3a5a70', fontStyle: 'italic' }}>{tok}</span>);
        last = line.length;
        break;
      } else if (tok.startsWith('"')) {
        parts.push(<span key={key++} style={{ color: '#00e5a0' }}>{tok}</span>);
      } else if (keywords.includes(tok)) {
        parts.push(<span key={key++} style={{ color: '#4d9fff', fontWeight: 500 }}>{tok}</span>);
      } else if (types.includes(tok)) {
        parts.push(<span key={key++} style={{ color: '#00d4ff' }}>{tok}</span>);
      } else if (/^[0-9]+$/.test(tok)) {
        parts.push(<span key={key++} style={{ color: '#ffb347' }}>{tok}</span>);
      } else {
        parts.push(<span key={key++} style={{ color: '#c2d4e0' }}>{tok}</span>);
      }
      last = m.index + tok.length;
    }
    if (last < line.length) parts.push(<span key={key++} style={{ color: '#c2d4e0' }}>{line.slice(last)}</span>);

    return <div key={li} style={{ minHeight: '20px' }}>{parts}</div>;
  });
}

export default function CodePanel() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CPP_CODE).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div style={styles.wrap}>
      <button style={styles.toggle} onClick={() => setOpen(o => !o)}>
        <span style={{ color: 'var(--blue)' }}>{'</>'}</span>
        <span style={{ flex: 1, textAlign: 'left' }}>C++ Implementation</span>
        <span style={{ color: 'var(--text3)', fontSize: '11px' }}>
          {open ? '▲ collapse' : '▼ expand'}
        </span>
      </button>
      {open && (
        <div style={styles.codeWrap}>
          <div style={styles.codeHeader}>
            <span style={{ color: 'var(--text3)', fontSize: '11px' }}>lru_cache.cpp</span>
            <button style={styles.copyBtn} onClick={handleCopy}>
              {copied ? '✓ copied' : 'copy'}
            </button>
          </div>
          <div style={styles.lineNumbers}>
            <div style={styles.numbers}>
              {CPP_CODE.split('\n').map((_, i) => (
                <div key={i} style={{ color: 'var(--text3)', fontSize: '11px', lineHeight: '20px', userSelect: 'none' }}>
                  {i + 1}
                </div>
              ))}
            </div>
            <pre style={styles.code}>{tokenize(CPP_CODE)}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  wrap: {
    background: 'var(--bg2)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    overflow: 'hidden',
  },
  toggle: {
    width: '100%',
    background: 'none',
    border: 'none',
    padding: '12px 16px',
    cursor: 'pointer',
    color: 'var(--text)',
    fontFamily: 'var(--mono)',
    fontSize: '13px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    borderBottom: '1px solid var(--border)',
  },
  codeWrap: {
    animation: 'fadeSlideIn 0.2s ease',
  },
  codeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '6px 16px',
    borderBottom: '1px solid var(--border)',
  },
  copyBtn: {
    background: 'none',
    border: '1px solid var(--border2)',
    borderRadius: '4px',
    color: 'var(--text2)',
    fontFamily: 'var(--mono)',
    fontSize: '10px',
    padding: '2px 8px',
    cursor: 'pointer',
  },
  lineNumbers: {
    display: 'flex',
    overflow: 'auto',
    maxHeight: '420px',
  },
  numbers: {
    padding: '12px 12px 12px 16px',
    borderRight: '1px solid var(--border)',
    background: 'var(--bg)',
    flexShrink: 0,
  },
  code: {
    padding: '12px 16px',
    fontSize: '12px',
    fontFamily: 'var(--mono)',
    lineHeight: '20px',
    background: 'transparent',
    whiteSpace: 'pre',
    color: 'var(--text)',
    flex: 1,
    overflowX: 'auto',
  },
};
