export default function StatCard({ icon: Icon, label, value, tone = "green", detail }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}>{Icon && <Icon size={21} strokeWidth={2.2} />}</div>
      <div className="stat-copy">
        <span>{label}</span>
        <strong className={tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : ""}>{value}</strong>
        {detail && <small>{detail}</small>}
      </div>
    </article>
  );
}