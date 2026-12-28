import ScalaGraph from './ScalaGraph';
import { useScale } from './useScale';
import type { ScaleEntry } from '@/lib/scala/entry';

// What a phone gets instead of the explorer: the linked scale's graph, and a
// line saying where the rest is. Graph above text, or beside it in landscape.
export default function ScalaPoster({ index }: { index: ScaleEntry[] }) {
  const { loaded, error } = useScale(index);
  return (
    <main className="flex h-dvh flex-col gap-6 p-5 font-mono text-[13px] leading-[1.45] landscape:flex-row">
      <div className="relative min-h-0 min-w-0 flex-1">
        {loaded && <ScalaGraph key={loaded.file} graph={loaded.graph} className="absolute inset-0" />}
      </div>
      <div className="flex flex-col gap-4 landscape:w-2/5 landscape:justify-center">
        {error && <p className="m-0">Could not read {error}</p>}
        {loaded && (
          <div className="[overflow-wrap:anywhere]">
            <h2 className="m-0 text-[17px] font-normal">{loaded.scale.name}</h2>
            <p className="m-0 line-clamp-4 text-(--ink)/80">{loaded.scale.description || '—'}</p>
          </div>
        )}
        <p className="m-0 border-t border-(--ink)/25 pt-4">
          Scalato is made for a larger screen. Open it on a computer to browse and play.
        </p>
      </div>
    </main>
  );
}
