import { HeartPulse } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo({ light = false, compact = false }) {
  return (
    <Link to="/" className={`brand ${light ? "brand-light" : ""}`} aria-label="SaluNex home">
      <span className="brand-mark"><HeartPulse size={compact ? 21 : 25} strokeWidth={2.1} /></span>
      {!compact && <span className="brand-name">Salu<span>Nex</span></span>}
    </Link>
  );
}
