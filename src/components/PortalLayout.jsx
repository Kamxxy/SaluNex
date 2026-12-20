import { NavLink, Link } from "react-router-dom";
import { Activity, LayoutDashboard, ClipboardList, MapPin, Stethoscope, CalendarDays, MessageCircle, Settings, LogOut, Menu, Bell, Users, Clock, UserRound } from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";

const patientLinks = [
  ["/patient/dashboard", "Overview", LayoutDashboard],
  ["#assessment", "Symptom assessment", ClipboardList],
  ["#hospitals", "Find hospitals", MapPin],
  ["#practitioners", "Practitioners", Stethoscope],
  ["#appointments", "Appointments", CalendarDays],
  ["#messages", "Messages", MessageCircle]
];
const practitionerLinks = [
  ["/practitioner/dashboard", "Overview", LayoutDashboard],
  ["#requests", "Consultation requests", ClipboardList],
  ["#appointments", "Appointments", CalendarDays],
  ["#patients", "Patients", Users],
  ["#availability", "Availability", Clock],
  ["#profile", "Professional profile", UserRound]
];

export default function PortalLayout({ role, children }) {
  const [open, setOpen] = useState(false);
  const practitioner = role === "practitioner";
  const links = practitioner ? practitionerLinks : patientLinks;
  return (
    <div className="portal">
      <aside className={`portal-sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand"><Logo /></div>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="sidebar-nav">
          {links.map(([to, label, Icon]) => (
            to.startsWith("/") ?
              <NavLink key={label} to={to} end className={({isActive}) => `sidebar-link ${isActive ? "active" : ""}`} onClick={() => setOpen(false)}><Icon size={18}/>{label}</NavLink> :
              <a key={label} href={to} className="sidebar-link" onClick={() => setOpen(false)}><Icon size={18}/>{label}</a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <a className="sidebar-link" href="#settings"><Settings size={18}/>Settings</a>
          <Link className="sidebar-link" to="/"><LogOut size={18}/>Sign out</Link>
          <div className="sidebar-user">
            <div className="avatar">{practitioner ? "DO" : "KA"}</div>
            <div><strong>{practitioner ? "Dr. Olivia" : "Kamal A."}</strong><small>{practitioner ? "Practitioner" : "Patient account"}</small></div>
          </div>
        </div>
      </aside>
      {open && <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setOpen(false)} />}
      <main className="portal-main">
        <header className="portal-topbar">
          <button className="icon-button mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation"><Menu size={21}/></button>
          <div className="topbar-context">{practitioner ? "Practitioner workspace" : "Patient workspace"}</div>
          <div className="topbar-actions"><button className="icon-button" aria-label="Notifications"><Bell size={19}/><i/></button><div className="avatar small">{practitioner ? "DO" : "KA"}</div></div>
        </header>
        <div className="portal-content">{children}</div>
      </main>
    </div>
  );
}