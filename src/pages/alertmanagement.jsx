import { useMemo, useState } from "react";
import { Check, Cloud, Flame, Search } from "lucide-react";
import { alertSeed } from "../data/sampledata";

const filters = ["All Alerts", "Critical", "Warning", "Normal"];

export default function AlertManagement() {
  const [alerts, setAlerts] = useState(alertSeed);
  const [filter, setFilter] = useState("All Alerts");
  const [query, setQuery] = useState("");
  const visible = useMemo(() => alerts.filter((alert) => {
    const matchesFilter = filter === "All Alerts" || alert.severity === filter;
    const matchesSearch = `${alert.id} ${alert.type} ${alert.camera} ${alert.severity} ${alert.status}`.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesSearch;
  }), [alerts, filter, query]);

  function updateStatus(id, status) {
    setAlerts((items) => items.map((alert) => alert.id === id ? { ...alert, status } : alert));
  }

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="alert-toolbar">
          <div className="filter-tabs" role="tablist" aria-label="Alert severity">
            {filters.map((item) => (
              <button key={item} className={`filter-tab ${filter === item ? "active" : ""}`} onClick={() => setFilter(item)}>
                {item !== "All Alerts" && <i className={`status-dot ${item.toLowerCase()}-dot`} />}
                {item}
                <span className="tab-count">{item === "All Alerts" ? alerts.length : alerts.filter((alert) => alert.severity === item).length}</span>
              </button>
            ))}
          </div>
          <label className="toolbar-search alert-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search alerts..." aria-label="Search alerts" /></label>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Alert ID</th><th>Type</th><th>Severity</th><th>Camera ID</th><th>Timestamp</th><th>Confidence</th><th>Status / Action</th></tr></thead>
            <tbody>
              {visible.map((alert) => (
                <tr key={alert.id}>
                  <td className="id-cell">{alert.id}</td>
                  <td><span className="type-cell">{alert.type === "Fire" ? <Flame size={15} className="text-red" /> : <Cloud size={15} className="text-amber" />}{alert.type}</span></td>
                  <td><span className={`severity-pill ${alert.severity.toLowerCase()}`}>{alert.severity}</span></td>
                  <td>{alert.camera}</td><td>{alert.timestamp}</td><td>{alert.confidence}%</td>
                  <td>
                    <div className="row-actions">
                      {alert.status === "Resolved" ? <span className="status-complete"><Check size={13} /> Resolved</span> : (
                        <>
                          {alert.status === "New" && <button className="action-button" onClick={() => updateStatus(alert.id, "Acknowledged")}>Acknowledge</button>}
                          {alert.status === "Acknowledged" && <span className="status-ack">Acknowledged</span>}
                          <button className="action-button resolve-button" onClick={() => updateStatus(alert.id, "Resolved")}>Resolve</button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && <tr><td colSpan="7" className="empty-table">No alerts found. Try a different search or filter.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
