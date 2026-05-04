import { ExternalLink, Filter, Pencil, Search } from "lucide-react";
import { priorities, statuses } from "../data/appData";
import { formatDate, nextStep, normalize } from "../utils/appUtils";
import StatusPill from "./StatusPill";

export default function ApplicationsView({ applications, filters, setFilters, onEdit }) {
  return (
    <section className="view-panel">
      <div className="section-heading">
        <div>
          <h3>Applications</h3>
          <p>Search, filter, sort, and maintain every opportunity in your pipeline.</p>
        </div>
      </div>

      <FilterBar filters={filters} setFilters={setFilters} />
      <ApplicationsTable applications={applications} onEdit={onEdit} />

      {!applications.length && (
        <div className="empty-state">
          <h3>No applications found</h3>
          <p>Add a new application or adjust your filters.</p>
        </div>
      )}
    </section>
  );
}

function FilterBar({ filters, setFilters }) {
  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

  return (
    <div className="filter-bar">
      <label>
        <span>
          <Search size={15} />
          Search
        </span>
        <input
          value={filters.query}
          onChange={(event) => update("query", event.target.value)}
          placeholder="Company, role, location..."
        />
      </label>
      <SelectFilter icon={<Filter size={15} />} label="Status" value={filters.status} onChange={(value) => update("status", value)}>
        <option>All</option>
        {statuses.map((status) => (
          <option key={status}>{status}</option>
        ))}
      </SelectFilter>
      <SelectFilter label="Priority" value={filters.priority} onChange={(value) => update("priority", value)}>
        <option>All</option>
        {priorities.map((priority) => (
          <option key={priority}>{priority}</option>
        ))}
      </SelectFilter>
      <SelectFilter label="Sort" value={filters.sortBy} onChange={(value) => update("sortBy", value)}>
        <option value="updated-desc">Recently updated</option>
        <option value="applied-desc">Newest applied</option>
        <option value="company-asc">Company A-Z</option>
        <option value="priority-desc">Priority</option>
      </SelectFilter>
    </div>
  );
}

function SelectFilter({ children, icon, label, value, onChange }) {
  return (
    <label>
      <span>
        {icon}
        {label}
      </span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
    </label>
  );
}

function ApplicationsTable({ applications, onEdit }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {["Company", "Role", "Status", "Priority", "Applied", "Next step", "Actions"].map((heading) => (
              <th key={heading}>{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <ApplicationRow app={app} key={app.id} onEdit={onEdit} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ApplicationRow({ app, onEdit }) {
  return (
    <tr>
      <td className="company-cell">
        <strong>{app.company}</strong>
        <span>{app.location || "Location not set"}</span>
      </td>
      <td className="role-cell">
        <strong>{app.role}</strong>
        <span>{app.source || "Source not set"}</span>
      </td>
      <td>
        <StatusPill status={app.status} />
      </td>
      <td>
        <strong className={`priority-${normalize(app.priority)}`}>{app.priority}</strong>
      </td>
      <td>{formatDate(app.appliedDate)}</td>
      <td>{nextStep(app)}</td>
      <td>
        <div className="table-actions">
          <button className="small-button" onClick={() => onEdit(app.id)} type="button">
            <Pencil size={15} />
            Edit
          </button>
          {app.link && (
            <a className="small-button" href={app.link} rel="noreferrer" target="_blank">
              <ExternalLink size={15} />
              Open
            </a>
          )}
        </div>
      </td>
    </tr>
  );
}
