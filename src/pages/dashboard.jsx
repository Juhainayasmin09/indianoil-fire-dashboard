import { Link } from "react-router-dom";
import { ArrowRight, Camera, Cloud, Flame, ShieldCheck } from "lucide-react";
import StatCard from "../components/statcard";
import CameraFeed from "../components/camerafeed";
import { cameraData, detectionSeed } from "../data/sampledata";

function DetectionIcon({ type }) {
  return type === "Fire" ? <Flame className="text-red" size={16} /> : <Cloud className="text-amber" size={16} />;
}

export default function Dashboard() {
  const latest = detectionSeed.slice(0, 4);
  return (
    <div className="page-stack">
      <section className="stats-grid">
        <StatCard icon={Camera} label="Total Cameras" value="08" detail="2 cameras offline" />
        <StatCard icon={Flame} label="Fire Detections" value="03" tone="red" detail="Today · sample data" />
        <StatCard icon={Cloud} label="Smoke Detections" value="07" tone="amber" detail="Today · sample data" />
        <StatCard icon={ShieldCheck} label="System Status" value="Active" detail="All services operational" />
      </section>

      <div className="dashboard-grid">
        <section className="panel dashboard-camera-panel">
          <div className="panel-heading">
            <div><h2>Live Camera Monitoring</h2><p>Preview feeds · Waiting for camera connection</p></div>
            <Link to="/cameras" className="text-link">View all <ArrowRight size={15} /></Link>
          </div>
          <div className="camera-grid dashboard-cameras">
            {cameraData.slice(0, 2).map((camera) => <CameraFeed key={camera.id} camera={camera} />)}
          </div>
        </section>

        <div className="dashboard-side">
          <section className="panel">
            <div className="panel-heading"><div><h2>Active Alerts</h2><p>Current alert overview</p></div><Link to="/alerts" className="subtle-link">Manage</Link></div>
            <div className="alert-summary">
              <div className="alert-level critical"><span>Critical</span><strong>01</strong></div>
              <div className="alert-level warning"><span>Warning</span><strong>02</strong></div>
              <div className="alert-level normal"><span>Normal</span><strong>05</strong></div>
            </div>
            <div className="mini-status-row">
              <span><i className="status-dot red-dot" /> Critical alert requires attention</span>
              <Link to="/alerts" aria-label="Open alert management"><ArrowRight size={15} /></Link>
            </div>
          </section>

          <section className="panel recent-panel">
            <div className="panel-heading"><div><h2>Recent Detection History</h2><p>Latest sample events</p></div><Link to="/history" className="subtle-link">All records</Link></div>
            <div className="recent-list">
              {latest.map((event) => (
                <div className="recent-row" key={event.id}>
                  <span className={`recent-icon ${event.type.toLowerCase()}`}><DetectionIcon type={event.type} /></span>
                  <div className="recent-detail"><strong>{event.type}</strong><span>{event.camera} · {event.timestamp.replace(" 2026", "")}</span></div>
                  <strong className="recent-confidence">{event.confidence}%</strong>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
