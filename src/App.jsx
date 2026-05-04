import { useMemo, useState } from "react";
import ApplicationsView from "./components/ApplicationsView";
import ApplicationModal from "./components/ApplicationModal";
import Dashboard from "./components/Dashboard";
import InterviewsView from "./components/InterviewsView";
import ReportsView from "./components/ReportsView";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { demoApplications, emptyApplication, priorityWeight } from "./data/appData";
import {
  createId,
  exportApplicationsCsv,
  loadApplications,
  normalize,
  saveApplications,
  startOfToday,
} from "./utils/appUtils";

function App() {
  const [applications, setApplications] = useState(loadApplications);
  const [activeView, setActiveView] = useState("Dashboard");
  const [filters, setFilters] = useState({
    query: "",
    status: "All",
    priority: "All",
    sortBy: "updated-desc",
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyApplication);

  const persist = (nextApplications) => {
    setApplications(nextApplications);
    saveApplications(nextApplications);
  };

  const filteredApplications = useMemo(() => {
    const search = normalize(filters.query);
    return [...applications]
      .filter((app) => {
        const searchable = normalize(`${app.company} ${app.role} ${app.location} ${app.source} ${app.status} ${app.notes}`);
        return (
          (!search || searchable.includes(search)) &&
          (filters.status === "All" || app.status === filters.status) &&
          (filters.priority === "All" || app.priority === filters.priority)
        );
      })
      .sort((a, b) => sortApplications(a, b, filters.sortBy));
  }, [applications, filters]);

  const metrics = useMemo(() => {
    const total = applications.length;
    const responses = applications.filter((app) => ["Screening", "Interview", "Offer", "Rejected"].includes(app.status)).length;
    return {
      total,
      interviews: applications.filter((app) => app.status === "Interview").length,
      offers: applications.filter((app) => app.status === "Offer").length,
      responseRate: total ? Math.round((responses / total) * 100) : 0,
    };
  }, [applications]);

  const upcomingActions = useMemo(() => {
    return applications
      .flatMap((app) => [
        ...(app.followUpDate ? [{ type: "Follow-up", date: app.followUpDate, app }] : []),
        ...(app.interviewDate ? [{ type: "Interview", date: app.interviewDate, app }] : []),
      ])
      .filter((item) => new Date(item.date) >= startOfToday())
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [applications]);

  const interviews = useMemo(() => {
    return applications
      .filter((app) => app.interviewDate)
      .sort((a, b) => new Date(a.interviewDate) - new Date(b.interviewDate));
  }, [applications]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyApplication);
    setModalOpen(true);
  };

  const openEditModal = (id) => {
    const app = applications.find((item) => item.id === id);
    if (!app) return;
    setEditingId(id);
    setForm({ ...emptyApplication, ...app });
    setModalOpen(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const record = cleanRecord(form, editingId);
    if (!record.company || !record.role) return;
    persist(editingId ? applications.map((app) => (app.id === editingId ? record : app)) : [record, ...applications]);
    setModalOpen(false);
  };

  const deleteApplication = (id) => {
    const app = applications.find((item) => item.id === id);
    if (!app || !window.confirm(`Delete ${app.company} - ${app.role}?`)) return;
    persist(applications.filter((item) => item.id !== id));
    setModalOpen(false);
  };

  const seedDemoData = () => {
    if (applications.length && !window.confirm("Replace current applications with demo data?")) return;
    persist(demoApplications.map((item) => ({ ...item, id: createId() })));
  };

  return (
    <div className="app-shell">
      <Sidebar activeView={activeView} nextAction={upcomingActions[0]} onChangeView={setActiveView} />
      <main className="main-content">
        <Topbar activeView={activeView} onCreate={openCreateModal} onExport={() => exportApplicationsCsv(applications)} />
        {activeView === "Dashboard" && (
          <Dashboard applications={applications} metrics={metrics} upcomingActions={upcomingActions} onSeedDemo={seedDemoData} />
        )}
        {activeView === "Applications" && (
          <ApplicationsView applications={filteredApplications} filters={filters} setFilters={setFilters} onEdit={openEditModal} />
        )}
        {activeView === "Interviews" && <InterviewsView interviews={interviews} onEdit={openEditModal} />}
        {activeView === "Reports" && <ReportsView applications={applications} />}
      </main>
      {modalOpen && (
        <ApplicationModal
          editingId={editingId}
          form={form}
          setForm={setForm}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSubmit}
          onDelete={deleteApplication}
        />
      )}
    </div>
  );
}

function sortApplications(a, b, sortBy) {
  if (sortBy === "applied-desc") return new Date(b.appliedDate || 0) - new Date(a.appliedDate || 0);
  if (sortBy === "company-asc") return a.company.localeCompare(b.company);
  if (sortBy === "priority-desc") return priorityWeight[b.priority] - priorityWeight[a.priority];
  return new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);
}

function cleanRecord(form, editingId) {
  return {
    ...form,
    id: editingId || createId(),
    company: form.company.trim(),
    role: form.role.trim(),
    location: form.location.trim(),
    contactName: form.contactName.trim(),
    contactEmail: form.contactEmail.trim(),
    salary: form.salary.trim(),
    link: form.link.trim(),
    notes: form.notes.trim(),
    updatedAt: new Date().toISOString(),
  };
}

export default App;
