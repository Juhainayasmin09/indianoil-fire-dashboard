import { useMemo, useState } from "react";
import { ArcElement, BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Tooltip } from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import { Download } from "lucide-react";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const reportOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { backgroundColor: "#183a2a", padding: 10 } },
  scales: { x: { grid: { display: false }, ticks: { color: "#7b867d", font: { size: 10 } } }, y: { beginAtZero: true, grid: { color: "#edf0ec" }, ticks: { color: "#7b867d", precision: 0, font: { size: 10 } } } },
};

function downloadCsv(rows) {
  const csv = [["Date", "Fire detections", "Smoke detections"], ...rows]
    .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","))
    .join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "indianoil-detection-analytics.csv";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Reports() {
  const [from, setFrom] = useState("2026-12-20");
  const [to, setTo] = useState("2026-12-26");
  const days = useMemo(() => {
    const start = new Date(`${from}T12:00:00`);
    const end = new Date(`${to}T12:00:00`);
    const labels = [];
    for (let day = new Date(start); day <= end && labels.length < 14; day.setDate(day.getDate() + 1)) {
      labels.push(`${day.getDate()} ${day.toLocaleString("en", { month: "short" })}`);
    }
    return labels.length ? labels : ["No dates"];
  }, [from, to]);
  const fireCounts = days.map((_, index) => [1, 3, 2, 2, 4, 3, 3][index % 7]);
  const smokeCounts = days.map((_, index) => [3, 5, 7, 6, 8, 5, 6][index % 7]);
  const donutData = { labels: ["Fire", "Smoke"], datasets: [{ data: [18, 32], backgroundColor: ["#e74b3f", "#f0a82e"], borderWidth: 0, hoverOffset: 5 }] };
  const barData = { labels: days, datasets: [
    { label: "Fire", data: fireCounts, backgroundColor: "#e74b3f", borderRadius: 3, barPercentage: 0.68 },
    { label: "Smoke", data: smokeCounts, backgroundColor: "#f0a82e", borderRadius: 3, barPercentage: 0.68 },
  ] };
  const reportRows = days.map((day, index) => [day, fireCounts[index] ?? 0, smokeCounts[index] ?? 0]);

  return (
    <div className="page-stack">
      <section className="page-toolbar report-toolbar">
        <div className="section-heading">Detection Analytics <span>· sample period overview</span></div>
        <div className="report-toolbar-controls">
          <div className="date-range">
            <label><span className="sr-only">Report start date</span><input type="date" value={from} onChange={(event) => setFrom(event.target.value)} /></label>
            <span>to</span>
            <label><span className="sr-only">Report end date</span><input type="date" min={from} value={to} onChange={(event) => setTo(event.target.value)} /></label>
          </div>
          <div className="toolbar-actions">
            <button className="button-secondary" onClick={() => downloadCsv(reportRows)}><Download size={15} /> Export CSV</button>
            <button className="button-secondary" onClick={() => window.print()}><Download size={15} /> Export PDF</button>
          </div>
        </div>
      </section>
      <div className="report-stat-line"><strong>50</strong><span>Total sample detections</span><span className="report-breakdown"><i className="fire-key" /> Fire <b>18 (36%)</b></span><span className="report-breakdown"><i className="smoke-key" /> Smoke <b>32 (64%)</b></span></div>
      <div className="report-grid">
        <section className="panel"><div className="panel-heading"><div><h2>Fire versus Smoke</h2><p>Detection distribution</p></div></div><div className="chart-area donut-area"><Doughnut data={donutData} options={{ responsive: true, maintainAspectRatio: false, cutout: "69%", plugins: { legend: { display: false } } }} /><div className="donut-total"><strong>50</strong><span>Total<br />Detections</span></div></div></section>
        <section className="panel"><div className="panel-heading"><div><h2>Daily Detection Trend</h2><p>Fire and smoke by date</p></div><div className="chart-legend"><span><i className="fire-key" />Fire</span><span><i className="smoke-key" />Smoke</span></div></div><div className="chart-area report-chart"><Bar data={barData} options={reportOptions} /></div></section>
      </div>
    </div>
  );
}
