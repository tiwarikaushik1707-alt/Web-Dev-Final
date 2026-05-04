import { BarChart3, BriefcaseBusiness, CalendarClock, LayoutDashboard } from "lucide-react";
import { formatDate } from "../utils/appUtils";

const navItems = [
  ["Dashboard", LayoutDashboard],
  ["Applications", BriefcaseBusiness],
  ["Interviews", CalendarClock],
  ["Reports", BarChart3],
];

export default function Sidebar({ activeView, nextAction, onChangeView }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">JT</div>
        <div>
          <p className="eyebrow">Career Workspace</p>
          <h1>Job Application Tracker</h1>
        </div>
      </div>

      <nav className="nav-list" aria-label="Primary navigation">
        {navItems.map(([view, Icon]) => (
          <button
            className={`nav-item ${activeView === view ? "active" : ""}`}
            key={view}
            onClick={() => onChangeView(view)}
            type="button"
          >
            <Icon size={18} />
            {view}
          </button>
        ))}
      </nav>

      <div className="sidebar-panel">
        <p className="panel-label">Next follow-up</p>
        <strong>{nextAction ? `${nextAction.type}: ${nextAction.app.company}` : "No pending tasks"}</strong>
        <span>
          {nextAction
            ? `${nextAction.app.role} - ${formatDate(nextAction.date, nextAction.date.includes("T"))}`
            : "Add an application to begin tracking."}
        </span>
      </div>
    </aside>
  );
}
