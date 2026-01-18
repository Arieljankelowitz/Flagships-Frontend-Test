import React from "react";
import "./style.css";
import { AssetSidebar } from './AssetSidebar.tsx';
const now = Date.now();const demoAssets = [
  { id: '1', title: 'Q4 Earnings PDF', kind: 'pdf', updatedAtMs: now - 5 * 60_000, tags: ['earnings', 'q4'] },
  { id: '2', title: 'Meeting Notes', kind: 'note', updatedAtMs: now - 60 * 60_000, tags: ['notes'] },
  { id: '3', title: 'Competitor News', kind: 'news', updatedAtMs: now - 10 * 60_000, tags: ['news', 'market'] },
];

export default function App() {
  return (
    <div>
      <h1>Hello StackBlitz!</h1>
      <div style={{ display: 'flex', height: 500 }}>
      <AssetSidebar assets={demoAssets} onSelect={(x) => console.log(x)} />
      </div>
    </div>
  );
}
