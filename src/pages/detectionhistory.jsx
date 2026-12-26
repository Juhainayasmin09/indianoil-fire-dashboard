import { useMemo, useState } from "react";
import { CategoryScale, Chart as ChartJS, Legend, LinearScale, LineElement, PointElement, Tooltip } from "chart.js";
import { Line } from "react-chartjs-2";
import { CalendarDays, Cloud, Download, Flame, Search } from "lucide-react";
import StatCard from "../components/statcard";
import { detectionSeed } from "../data/sampledata";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { backgroundColor: "#183a2a", padding: 10 } },
  scales: {
    x: { grid: { display: false }, ticks: { color: "#7b867d", font: { size: 10 } } },
    y: { beginAtZero: true, grid: { color: "#edf0ec" }, ticks: { color: "#7b867d", precision: 0, font: { size: 10 } } },
  },
};

function downloadCsv(records) {
  const headers = ["Event ID", "Type", "Camera ID", "Timestamp", "Confidence"];
  const rows = records.map((record) => [record.id, record.type, record.camera, record.timestamp, `${record.confidence}%`]);
  const csv = [headers, ...rows].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "indianoil-detection-history.csv";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function DetectionHistory() {
  const [query, setQuery] = useState("");
  const [from, setFrom] = useState("2026-12-20");
  const [to, setTo] = useState("2026-12-26");
  const records = useMemo(() => detectionSeed.filter((record) =>
    record.date >= from && record.date <= to &&
    `${record.id} ${record.type} ${record.camera} ${record.timestamp}`.toLowerCase().includes(query.toLowerCase())
  ), [from, to, query]);
  const fireCount = records.filter((record) => record.type === "Fire").length;
  const smokeCount = records.filter((record) => record.type === "Smoke").length;
  const labels = ["20 Dec", "21 Dec", "22 Dec", "23 Dec", "24 Dec", "25 Dec", "26 Dec"];
  const chartData = {
    labels,
    datasets: [
      { label: "Fire", data: [1, 0, 1, 0, 1, 2, 0], borderColor: "#dc4439", backgroundColor: "#dc4439", tension: 0.35, pointRadius: 3 },
      { label: "Smoke", data: [1, 1, 0, 2, 1, 2, 0], borderColor: "#efa72d", backgroundColor: "#efa72d", tension: 0.35, pointRadius: 3 },
    ],
  };

  return (
    <div className="page-stack">
      <section className="page-toolbar history-toolbar">
        <div className="date-range">
          <label><CalendarDays size={15} /><span className="sr-only">From date</span><input type="date" value={from} onChange={(event) => setFrom(event.target.value)} /></label>
          <span>to</span>
          <label><span className="sr-only">To date</span><input type="date" value={to} min={from} onChange={(event) => setTo(event.target.value)} /></label>
        </div>
        <div className="toolbar-actions">
          <button className="button-secondary" onClick={() => downloadCsv(records)}><Download size={15} /> Export CSV</button>
          <button className="button-secondary" onClick={() => window.print()}><Download size={15} /> Export PDF</button>
        </div>
      </section>

      <section className="history-overview">
        <div className="history-stats">
          <h2 className="section-heading">Detection Statistics <span>({records.length} events in selected period)</span></h2>
          <div className="stats-grid two-stats">
            <StatCard icon={Flame} label="Fire Detections" value={String(fireCount).padStart(2, "0")} tone="red" />
            <StatCard icon={Cloud} label="Smoke Detections" value={String(smokeCount).padStart(2, "0")} tone="amber" />
          </div>
        </div>
        <section className="panel trend-panel">
          <div className="panel-heading"><div><h2>Detection Trend</h2><p>Sample events by day</p></div><div className="chart-legend"><span><i className="fire-key" />Fire</span><span><i className="smoke-key" />Smoke</span></div></div>
          <div className="chart-area history-chart"><Line data={chartData} options={chartOptions} /></div>
        </section>
      </section>

      <section className="panel">
        <div className="panel-heading table-panel-heading"><div><h2>Detection Records</h2><p>Search events within the selected date range</p></div><span className="record-count">{records.length} records</span></div>
        <label className="toolbar-search table-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by camera ID, event ID..." aria-label="Search detection records" /></label>
        <div className="table-wrap">
          <table><thead><tr><th>Event ID</th><th>Type</th><th>Camera ID</th><th>Timestamp</th><th>Confidence</th><th>Action</th></tr></thead>
            <tbody>{records.map((record) => (
              <tr key={record.id}><td className="id-cell">{record.id}</td><td><span className="type-cell">{record.type === "Fire" ? <Flame size={15} className="text-red" /> : <Cloud size={15} className="text-amber" />}{record.type}</span></td><td>{record.camera}</td><td>{record.timestamp}</td><td>{record.confidence}%</td><td><span className="view-tag">View</span></td></tr>
            ))}
              {records.length === 0 && <tr><td colSpan="6" className="empty-table">No detections found for this search and date range.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
