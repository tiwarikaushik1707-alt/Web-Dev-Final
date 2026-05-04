import { sources, statuses } from "../data/appData";

export default function ReportsView({ applications }) {
  const maxStatusCount = Math.max(
    1,
    ...statuses.map((status) => applications.filter((app) => app.status === status).length)
  );
  const sourceReport = sources
    .map((source) => ({ source, count: applications.filter((app) => app.source === source).length }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count);

  return (
    <section className="view-panel">
      <div className="section-heading">
        <div>
          <h3>Reports</h3>
          <p>Measure progress and improve your job search strategy.</p>
        </div>
      </div>

      <div className="reports-grid">
        <StatusDistribution applications={applications} maxStatusCount={maxStatusCount} />
        <SourcePerformance sourceReport={sourceReport} />
      </div>
    </section>
  );
}

function StatusDistribution({ applications, maxStatusCount }) {
  return (
    <section className="workspace-panel">
      <h3>Status Distribution</h3>
      <div className="bar-chart">
        {statuses.map((status) => {
          const count = applications.filter((app) => app.status === status).length;
          return (
            <div className="bar-row" key={status}>
              <span>{status}</span>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${(count / maxStatusCount) * 100}%` }} />
              </div>
              <strong>{count}</strong>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SourcePerformance({ sourceReport }) {
  return (
    <section className="workspace-panel">
      <h3>Source Performance</h3>
      <div className="source-list">
        {sourceReport.map((item) => (
          <article className="source-item" key={item.source}>
            <strong>{item.source}</strong>
            <span>
              {item.count} application{item.count === 1 ? "" : "s"}
            </span>
          </article>
        ))}
        {!sourceReport.length && (
          <div className="empty-state compact-empty">
            <h3>No source data</h3>
            <p>Add applications to compare sources.</p>
          </div>
        )}
      </div>
    </section>
  );
}
