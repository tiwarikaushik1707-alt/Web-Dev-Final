export default function MetricCard({ label, value, icon: Icon }) {
  return (
    <article className="metric-card">
      <span>
        <Icon size={18} />
        {label}
      </span>
      <strong>{value}</strong>
    </article>
  );
}
