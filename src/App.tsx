import { useSyncExternalStore } from 'react';
import index from 'virtual:scale-index';
import ScalaExplorer from './components/ScalaExplorer';
import ScalaPoster from './components/ScalaPoster';

// Phones and small tablets, either way up. A narrow window on a computer still
// gets the explorer: it works with a mouse.
const small = matchMedia('(pointer: coarse) and (max-width: 1023px)');
const watch = (changed: () => void) => {
  small.addEventListener('change', changed);
  return () => small.removeEventListener('change', changed);
};

export default function App() {
  const phone = useSyncExternalStore(watch, () => small.matches);
  return phone ? <ScalaPoster index={index} /> : <ScalaExplorer index={index} />;
}
