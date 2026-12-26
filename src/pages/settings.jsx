import { useState } from "react";
import { Check, Pencil, Plus, Settings2, Trash2 } from "lucide-react";
import { cameraData } from "../data/sampledata";

const initialCameras = cameraData.map((camera, index) => ({ ...camera, resolution: index === 2 ? "1280 × 720" : "1920 × 1080" }));
const initialSettings = { notifications: true, email: true, sound: true, recording: true };

function CameraConfiguration() {
  const [cameras, setCameras] = useState(initialCameras);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ id: "", location: "", resolution: "1920 × 1080" });
  const [error, setError] = useState("");
  const startAdd = () => { setForm({ id: "", location: "", resolution: "1920 × 1080" }); setEditing("new"); setError(""); };
  const startEdit = (camera) => { setForm({ id: camera.id, location: camera.location, resolution: camera.resolution }); setEditing(camera.id); setError(""); };
  const saveCamera = (event) => {
    event.preventDefault();
    if (!form.id.trim() || !form.location.trim()) { setError("Enter both a camera ID and location."); return; }
    const duplicate = cameras.some((camera) => camera.id.toLowerCase() === form.id.trim().toLowerCase() && camera.id !== editing);
    if (duplicate) { setError("That camera ID is already in use."); return; }
    const next = { id: form.id.trim().toUpperCase(), location: form.location.trim(), resolution: form.resolution, status: "Online", image: cameraData[0].image };
    setCameras((items) => editing === "new" ? [...items, next] : items.map((camera) => camera.id === editing ? { ...camera, ...next } : camera));
    setEditing(null);
  };
  const removeCamera = (id) => setCameras((items) => items.filter((camera) => camera.id !== id));
  return (
    <div className="config-layout">
      <section className="panel config-panel">
        <div className="panel-heading"><div><h2>Camera Configuration</h2><p>Manage camera locations and stream settings</p></div><button className="button-primary" onClick={startAdd}><Plus size={16} /> Add Camera</button></div>
        {editing && <form className="camera-edit-form" onSubmit={saveCamera}>
          <label>Camera ID<input value={form.id} onChange={(event) => setForm({ ...form, id: event.target.value })} placeholder="CAM-09" /></label>
          <label>Location<input value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} placeholder="New area" /></label>
          <label>Resolution<select value={form.resolution} onChange={(event) => setForm({ ...form, resolution: event.target.value })}><option>1920 × 1080</option><option>1280 × 720</option><option>2560 × 1440</option></select></label>
          <button className="button-primary" type="submit"><Check size={15} /> Save</button><button className="button-secondary" type="button" onClick={() => setEditing(null)}>Cancel</button>
          {error && <span className="form-error">{error}</span>}
        </form>}
        <div className="table-wrap"><table><thead><tr><th>Camera ID</th><th>Location</th><th>Status</th><th>Resolution</th><th>Action</th></tr></thead><tbody>
          {cameras.map((camera) => <tr key={camera.id}><td className="id-cell">{camera.id}</td><td>{camera.location}</td><td><span className={`severity-pill ${camera.status === "Online" ? "online" : "offline"}`}>{camera.status}</span></td><td>{camera.resolution}</td><td><div className="row-actions"><button className="icon-button table-icon" onClick={() => startEdit(camera)} aria-label={`Edit ${camera.id}`}><Pencil size={14} /></button><button className="icon-button table-icon danger-icon" onClick={() => removeCamera(camera.id)} aria-label={`Delete ${camera.id}`}><Trash2 size={14} /></button></div></td></tr>)}
          {cameras.length === 0 && <tr><td colSpan="5" className="empty-table">No cameras configured. Add a camera to get started.</td></tr>}
        </tbody></table></div>
      </section>
    </div>
  );
}

function SystemSettings() {
  const [settings, setSettings] = useState(initialSettings);
  const [sensitivity, setSensitivity] = useState("Medium");
  const preferences = [
    ["notifications", "Alert Notifications", "Show notifications when an event is detected"],
    ["email", "Email Alerts", "Send email for critical and warning alerts"],
    ["sound", "Sound Alarm", "Play an alarm for critical fire detections"],
    ["recording", "Auto Event Recording", "Save a clip when an event is detected"],
  ];
  return (
    <section className="settings-panel panel">
      <div className="panel-heading"><div><h2>System Settings</h2><p>Manage alert preferences and detection behavior</p></div><Settings2 size={19} className="text-muted" /></div>
      <div className="settings-list">{preferences.map(([key, title, description]) => (
        <div className="setting-row" key={key}><div><strong>{title}</strong><span>{description}</span></div><button className={`toggle ${settings[key] ? "on" : ""}`} role="switch" aria-checked={settings[key]} aria-label={title} onClick={() => setSettings((current) => ({ ...current, [key]: !current[key] }))}><span /></button></div>
      ))}</div>
      <div className="sensitivity-row"><div><strong>Detection Sensitivity</strong><span>Adjust the sensitivity threshold used by the connected model</span></div><select value={sensitivity} onChange={(event) => setSensitivity(event.target.value)} aria-label="Detection sensitivity"><option>Low</option><option>Medium</option><option>High</option></select></div>
    </section>
  );
}

export default function Settings() {
  return (
    <div className="page-stack">
      <CameraConfiguration />
      <SystemSettings />
    </div>
  );
}
