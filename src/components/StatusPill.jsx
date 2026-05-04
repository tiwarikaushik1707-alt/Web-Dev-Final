import { normalize } from "../utils/appUtils";

export default function StatusPill({ status }) {
  return <span className={`pill ${normalize(status).replace(/\s+/g, "-")}`}>{status}</span>;
}
