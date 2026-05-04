import { BarChart3, BriefcaseBusiness, CalendarClock, CheckCircle2, FileText } from "lucide-react";
import { formatDate } from "../utils/appUtils";
import MetricCard from "./MetricCard";

export default function Dashboard({ applications, metrics, upcomingActions, onSeedDemo }) {
  return (
    <section className="view-panel">
      <div className="section-heading">
        <div>
          <h3>Pipeline Overview</h3>
          <p>Track opportunities, interviews, contacts, and next actions from one workspace.</p>
        </div>
        <button className="ghost-button" onClick={onSeedDemo} type="button">
          <FileText size={17} />
          Load demo data
        </button>
      </div>

      <div className="metrics-grid">
        <MetricCard label="Total applications" value={metrics.total} icon={BriefcaseBusiness} />
        <MetricCard label="Interview stage" value={metrics.interviews} icon={CalendarClock} />
        <MetricCard label="Offers" value={metrics.offers} icon={CheckCircle2} />
        <MetricCard label="Response rate" value={`${metrics.responseRate}%`} icon={BarChart3} />
      </div>

      <div className="dashboard-grid">
        <StatusBoard applications={applications} />
        <UpcomingActions actions={upcomingActions} />
      </div>
    </section>
  );
}

function StatusBoard({ applications }) {
  return (
    <section className="workspace-panel">
      <PanelHeading title="Status Board" copy="See how applications are moving through the hiring pipeline." />
      <div className="kanban-board">
        {["Saved", "Applied", "Screening", "Interview"].map((status) => {
          const apps = applications.filter((app) => app.status === status);
          return (
            <article className="kanban-column" key={status}>
              <h4>
                {status}
                <span>{apps.length}</span>
              </h4>
              {apps.slice(0, 4).map((app) => (
                <div className="mini-card" key={app.id}>
                  <strong>{app.company}</strong>
                  <span>{app.role}</span>
                </div>
              ))}
              {!apps.length && <p className="muted-text">No applications</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function UpcomingActions({ actions }) {
  return (
    <section className="workspace-panel">
      <PanelHeading title="Upcoming Actions" copy="Follow-ups and interviews due soon." />
      <div className="timeline-list">
        {actions.slice(0, 6).map((item) => (
          <article className="timeline-item" key={`${item.app.id}-${item.type}`}>
            <strong>
              {item.type}: {item.app.company}
            </strong>
            <span>{`${item.app.role} - ${formatDate(item.date, item.date.includes("T"))}`}</span>
          </article>
        ))}
        {!actions.length && (
          <div className="empty-state compact-empty">
            <h3>No upcoming actions</h3>
            <p>Add follow-up or interview dates to stay on track.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function PanelHeading({ title, copy }) {
  return (
    <div className="section-heading compact">
      <div>
        <h3>{title}</h3>
        <p>{copy}</p>
      </div>
    </div>
  );
}
