import { STORAGE_KEY } from "../data/appData";

export function createId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `app-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function loadApplications() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveApplications(applications) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
}

export function formatDate(value, includeTime = false) {
  if (!value) return "Not set";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not set";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: includeTime ? "2-digit" : undefined,
    minute: includeTime ? "2-digit" : undefined,
  }).format(date);
}

export function normalize(value) {
  return String(value || "").toLowerCase().trim();
}

export function startOfToday() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

export function nextStep(app) {
  if (app.interviewDate) return `Interview ${formatDate(app.interviewDate, true)}`;
  if (app.followUpDate) return `Follow up ${formatDate(app.followUpDate)}`;
  if (app.status === "Offer") return "Review offer";
  if (app.status === "Rejected") return "Archive notes";
  return "Set next action";
}

export function exportApplicationsCsv(applications) {
  const headers = [
    "Company",
    "Role",
    "Location",
    "Source",
    "Status",
    "Priority",
    "Applied Date",
    "Follow-up Date",
    "Interview Date",
    "Contact Name",
    "Contact Email",
    "Salary",
    "Link",
    "Notes",
  ];
  const rows = applications.map((app) => [
    app.company,
    app.role,
    app.location,
    app.source,
    app.status,
    app.priority,
    app.appliedDate,
    app.followUpDate,
    app.interviewDate,
    app.contactName,
    app.contactEmail,
    app.salary,
    app.link,
    app.notes,
  ]);
  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell || "").replaceAll('"', '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `job-applications-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
