import { Pencil } from "lucide-react";
import { formatDate } from "../utils/appUtils";
import StatusPill from "./StatusPill";

export default function InterviewsView({ interviews, onEdit }) {
  return (
    <section className="view-panel">
      <div className="section-heading">
        <div>
          <h3>Interviews</h3>
          <p>Prepare for scheduled screens, technical rounds, and final interviews.</p>
        </div>
      </div>

      <div className="interview-grid">
        {interviews.map((app) => (
          <InterviewCard app={app} key={app.id} onEdit={onEdit} />
        ))}
      </div>

      {!interviews.length && (
        <div className="empty-state">
          <h3>No interviews scheduled</h3>
          <p>Applications with interview dates will appear here.</p>
        </div>
      )}
    </section>
  );
}

function InterviewCard({ app, onEdit }) {
  return (
    <article className="interview-card">
      <strong>{app.company}</strong>
      <span>{`${app.role} - ${app.location || "Location not set"}`}</span>
      <div className="meta-row">
        <StatusPill status="Interview" />
        <span className="pill neutral">{formatDate(app.interviewDate, true)}</span>
      </div>
      <p>{app.notes || "Add preparation notes before the interview."}</p>
      <button className="small-button" onClick={() => onEdit(app.id)} type="button">
        <Pencil size={15} />
        Update notes
      </button>
    </article>
  );
}
