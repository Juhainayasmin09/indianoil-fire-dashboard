import { useMemo, useState } from "react";
import { Grid2X2, List, Search, X } from "lucide-react";
import CameraFeed from "../components/camerafeed";
import { cameraData } from "../data/sampledata";

export default function CameraMonitoring() {
  const [query, setQuery] = useState("");
  const [view, setView] = useState("grid");
  const [expanded, setExpanded] = useState(null);
  const cameras = useMemo(() => cameraData.filter((camera) =>
    `${camera.id} ${camera.location} ${camera.status}`.toLowerCase().includes(query.toLowerCase())
  ), [query]);

  function openFullscreen(camera) {
    setExpanded(camera);
  }
  function closeFullscreen() {
    setExpanded(null);
  }

  return (
    <div className="page-stack">
      <section className="page-toolbar">
        <div className="toolbar-search">
          <Search size={17} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search camera or location..." aria-label="Search cameras" />
        </div>
        <div className="toolbar-actions">
          <span className="result-count">{cameras.length} cameras</span>
          <div className="view-toggle" aria-label="Camera view options">
            <button className={view === "grid" ? "selected" : ""} onClick={() => setView("grid")} aria-label="Grid view"><Grid2X2 size={17} /></button>
            <button className={view === "list" ? "selected" : ""} onClick={() => setView("list")} aria-label="List view"><List size={18} /></button>
          </div>
        </div>
      </section>

      <section className={`camera-grid monitoring-grid ${view === "list" ? "list-view" : ""}`}>
        {cameras.map((camera) => <CameraFeed key={camera.id} camera={camera} onExpand={openFullscreen} />)}
        {cameras.length === 0 && <div className="empty-state panel">No cameras match your search.</div>}
      </section>

      {expanded && (
        <div className="modal-backdrop" role="presentation" onClick={closeFullscreen}>
          <section className="camera-modal" role="dialog" aria-modal="true" aria-label={`${expanded.id} sample feed`} onClick={(event) => event.stopPropagation()}>
            <div className="modal-heading"><div><strong>{expanded.id} · {expanded.location}</strong><span>Sample camera preview</span></div><button className="icon-button" onClick={closeFullscreen} aria-label="Close preview"><X size={18} /></button></div>
            <CameraFeed camera={expanded} compact />
          </section>
        </div>
      )}
    </div>
  );
}
