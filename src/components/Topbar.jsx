import { Download, Plus } from "lucide-react";

export default function Topbar({ activeView, onCreate, onExport }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Application pipeline</p>
        <h2>{activeView}</h2>
      </div>
      <div className="topbar-actions">
        <button className="ghost-button" onClick={onExport} type="button">
          <Download size={17} />
          Export CSV
        </button>
        <button className="primary-button" onClick={onCreate} type="button">
          <Plus size={18} />
          Add application
        </button>
      </div>
    </header>
  );
}
