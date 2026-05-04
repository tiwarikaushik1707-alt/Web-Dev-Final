import { ListChecks, Trash2, X } from "lucide-react";
import { priorities, sources, statuses } from "../data/appData";

export default function ApplicationModal({ editingId, form, setForm, onClose, onSubmit, onDelete }) {
  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="application-modal" role="dialog" aria-modal="true" aria-labelledby="applicationModalTitle">
        <form onSubmit={onSubmit}>
          <div className="dialog-header">
            <div>
              <p className="eyebrow">Application record</p>
              <h3 id="applicationModalTitle">{editingId ? "Edit application" : "Add application"}</h3>
            </div>
            <button className="icon-button" onClick={onClose} type="button" aria-label="Close form">
              <X size={18} />
            </button>
          </div>

          <div className="form-grid">
            <TextField label="Company *" required value={form.company} onChange={(value) => updateField("company", value)} />
            <TextField label="Role *" required value={form.role} onChange={(value) => updateField("role", value)} />
            <TextField label="Location" value={form.location} onChange={(value) => updateField("location", value)} />
            <SelectField label="Source" options={sources} value={form.source} onChange={(value) => updateField("source", value)} />
            <SelectField label="Status" options={statuses} value={form.status} onChange={(value) => updateField("status", value)} />
            <SelectField
              label="Priority"
              options={priorities}
              value={form.priority}
              onChange={(value) => updateField("priority", value)}
            />
            <TextField label="Applied date" type="date" value={form.appliedDate} onChange={(value) => updateField("appliedDate", value)} />
            <TextField
              label="Follow-up date"
              type="date"
              value={form.followUpDate}
              onChange={(value) => updateField("followUpDate", value)}
            />
            <TextField
              label="Interview date"
              type="datetime-local"
              value={form.interviewDate}
              onChange={(value) => updateField("interviewDate", value)}
            />
            <TextField label="Salary range" value={form.salary} onChange={(value) => updateField("salary", value)} />
            <TextField label="Contact name" value={form.contactName} onChange={(value) => updateField("contactName", value)} />
            <TextField
              label="Contact email"
              type="email"
              value={form.contactEmail}
              onChange={(value) => updateField("contactEmail", value)}
            />
            <TextField label="Job link" type="url" value={form.link} onChange={(value) => updateField("link", value)} wide />
            <Field label="Notes" wide>
              <textarea rows="4" value={form.notes} onChange={(event) => updateField("notes", event.target.value)} />
            </Field>
          </div>

          <div className="dialog-actions">
            {editingId && (
              <button className="danger-button" onClick={() => onDelete(editingId)} type="button">
                <Trash2 size={17} />
                Delete
              </button>
            )}
            <span className="spacer" />
            <button className="ghost-button" onClick={onClose} type="button">
              Cancel
            </button>
            <button className="primary-button" type="submit">
              <ListChecks size={17} />
              Save application
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function TextField({ label, required = false, type = "text", value, onChange, wide = false }) {
  return (
    <Field label={label} wide={wide}>
      <input required={required} type={type} value={value} onChange={(event) => onChange(event.target.value)} />
    </Field>
  );
}

function SelectField({ label, options, value, onChange }) {
  return (
    <Field label={label}>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Field>
  );
}

function Field({ label, wide = false, children }) {
  return (
    <label className={wide ? "wide" : ""}>
      <span>{label}</span>
      {children}
    </label>
  );
}
