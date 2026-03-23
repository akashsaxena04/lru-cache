import { useState, useCallback, useRef } from 'react';

export function useLRUCache(initialCapacity = 5) {
  const [capacity, setCapacityState] = useState(initialCapacity);
  const [order, setOrder] = useState([]);
  const [cacheMap, setCacheMap] = useState({});
  const [stats, setStats] = useState({ hits: 0, misses: 0, ops: 0 });
  const [log, setLog] = useState([]);
  const [lastOp, setLastOp] = useState(null);

  const orderRef = useRef([]);
  const mapRef = useRef({});
  const capacityRef = useRef(initialCapacity);

  const addLog = useCallback((entry) => {
    setLog(prev => [{ ...entry, id: Date.now() + Math.random() }, ...prev].slice(0, 80));
  }, []);

  const get = useCallback((rawKey) => {
    const key = String(rawKey).trim();
    if (!key) return;
    const currentMap = mapRef.current;
    const currentOrder = orderRef.current;
    setStats(s => ({ ...s, ops: s.ops + 1 }));
    if (!Object.prototype.hasOwnProperty.call(currentMap, key)) {
      setStats(s => ({ ...s, misses: s.misses + 1 }));
      setLastOp({ type: 'miss', key });
      addLog({ type: 'miss', op: 'GET', key, val: null });
      return;
    }
    const val = currentMap[key];
    setStats(s => ({ ...s, hits: s.hits + 1 }));
    const newOrder = [key, ...currentOrder.filter(k => k !== key)];
    orderRef.current = newOrder;
    setOrder(newOrder);
    setLastOp({ type: 'hit', key });
    addLog({ type: 'hit', op: 'GET', key, val });
  }, [addLog]);

  const put = useCallback((rawKey, rawVal) => {
    const key = String(rawKey).trim();
    if (!key) return;
    const value = rawVal !== undefined ? rawVal : 0;
    const currentMap = { ...mapRef.current };
    const currentOrder = [...orderRef.current];
    const cap = capacityRef.current;
    setStats(s => ({ ...s, ops: s.ops + 1 }));
    let evicted = null;
    if (Object.prototype.hasOwnProperty.call(currentMap, key)) {
      currentMap[key] = value;
      const newOrder = [key, ...currentOrder.filter(k => k !== key)];
      orderRef.current = newOrder;
      mapRef.current = currentMap;
      setOrder(newOrder);
      setCacheMap({ ...currentMap });
      setLastOp({ type: 'update', key });
      addLog({ type: 'update', op: 'PUT', key, val: value });
    } else {
      if (currentOrder.length >= cap) {
        evicted = currentOrder[currentOrder.length - 1];
        delete currentMap[evicted];
      }
      currentMap[key] = value;
      const newOrder = evicted
        ? [key, ...currentOrder.filter(k => k !== evicted)]
        : [key, ...currentOrder];
      orderRef.current = newOrder;
      mapRef.current = currentMap;
      setOrder(newOrder);
      setCacheMap({ ...currentMap });
      setLastOp({ type: 'put', key, evicted });
      addLog({ type: evicted ? 'evict' : 'put', op: 'PUT', key, val: value, evicted });
    }
  }, [addLog]);

  const reset = useCallback(() => {
    orderRef.current = [];
    mapRef.current = {};
    setOrder([]);
    setCacheMap({});
    setStats({ hits: 0, misses: 0, ops: 0 });
    setLog([]);
    setLastOp(null);
  }, []);

  const changeCapacity = useCallback((cap) => {
    const c = Math.max(1, Math.min(10, parseInt(cap) || 5));
    capacityRef.current = c;
    setCapacityState(c);
    const currentOrder = orderRef.current;
    const currentMap = mapRef.current;
    if (currentOrder.length > c) {
      const newOrder = currentOrder.slice(0, c);
      const newMap = {};
      newOrder.forEach(k => { newMap[k] = currentMap[k]; });
      orderRef.current = newOrder;
      mapRef.current = newMap;
      setOrder(newOrder);
      setCacheMap(newMap);
    }
  }, []);

  return { capacity, order, map: cacheMap, stats, log, lastOp, get, put, reset, changeCapacity };
}
