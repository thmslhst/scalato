import { useCallback, useEffect, useState } from 'react';
import type { ScaleEntry } from '@/lib/scala/entry';
import { parseScl, type Scale } from '@/lib/scala/scl';
import { toGraph, type Graph } from '@/lib/scala/graph';
import { scaleFacts, type Facts } from '@/lib/scala/facts';

// Which scale is open, and its parsed file.
//
// The index is in the bundle (see scale-index.ts). The file itself is fetched from
// /scales/<file> and parsed here, so choosing one costs a single small request.
// The choice lives in the URL (?scale=<name>) so a scale can be linked to.

export const stem = (file: string) => file.replace(/\.scl$/i, '');

export interface Loaded {
  file: string;
  lines: string[];
  scale: Scale;
  graph: Graph;
  facts: Facts;
  vertexOf: number[]; // degree → graph vertex
}

function load(file: string, text: string): Loaded {
  const scale = parseScl(text, stem(file));
  const graph = toGraph(scale);
  const period = graph.periodCents;
  const vertexOf = [0, ...scale.pitches.slice(0, -1).map(p => p.cents)].map(c => {
    const within = ((c % period) + period) % period;
    return graph.vertices.findIndex(v => Math.abs(v.cents - within) < 1e-3);
  });
  return { file, lines: text.split(/\r?\n/), scale, graph, facts: scaleFacts(scale), vertexOf };
}

export function useScale(index: ScaleEntry[]) {
  const [file, setFile] = useState<string | null>(null);
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [error, setError] = useState<string | null>(null);

  const choose = useCallback((next: string) => {
    setFile(next);
    history.replaceState(null, '', `?scale=${encodeURIComponent(stem(next))}`);
  }, []);

  // First visit: the scale in the URL, else a random one.
  useEffect(() => {
    const wanted = new URLSearchParams(location.search).get('scale');
    const found = wanted && index.find(([f]) => stem(f) === wanted);
    const first = found ? found[0] : index[Math.floor(Math.random() * index.length)]?.[0];
    if (first) choose(first);
  }, [index, choose]);

  useEffect(() => {
    if (!file) return;
    let stale = false;
    fetch(`/scales/${encodeURIComponent(file)}`)
      .then(r => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`${r.status} ${r.statusText}`))))
      .then(buf => {
        if (stale) return;
        // The archive is ASCII plus a few Latin-1 files; Latin-1 decodes both.
        setLoaded(load(file, new TextDecoder('latin1').decode(buf)));
        setError(null);
      })
      .catch(err => !stale && setError(`${file}: ${(err as Error).message}`));
    return () => { stale = true; };
  }, [file]);

  return { file, choose, loaded, error };
}
