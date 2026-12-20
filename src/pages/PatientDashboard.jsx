import { ArrowRight, ClipboardList, MapPin, Stethoscope, CalendarDays, Clock3, HeartPulse, Info } from "lucide-react";
import { Link } from "react-router-dom";
import PortalLayout from "../components/PortalLayout";
import Button from "../components/Button";

const shortcuts = [
  [ClipboardList, "Symptom assessment", "Explore possible next steps", "#assessment", "blue"],
  [MapPin, "Find hospitals", "Explore facilities near you", "#hospitals", "green"],
  [Stethoscope, "Find a practitioner", "Discover healthcare professionals", "#practitioners", "purple"],
  [CalendarDays, "Appointments", "Manage your care visits", "#appointments", "orange"]
];
export default function PatientDashboard() {
  return <PortalLayout role="patient">
    <div className="dashboard-welcome"><div><span className="eyebrow">PATIENT OVERVIEW</span><h1>Good morning, Kamal <span>👋</span></h1><p>What would you like help with today?</p></div><div className="welcome-date">Your health space</div></div>
    <div className="notice-card"><Info size={19}/><p><strong>A helpful reminder</strong><br/>SaluNex provides general health information, not a medical diagnosis. If you think you may be experiencing an emergency, seek urgent medical care immediately.</p></div>
    <section className="dashboard-section"><div className="dashboard-section-heading"><div><h2>Quick actions</h2><p>Choose where you would like to start.</p></div></div><div className="shortcut-grid">{shortcuts.map(([Icon,title,desc,href,color])=><a href={href} className="shortcut-card" key={title}><span className={`shortcut-icon ${color}`}><Icon size={21}/></span><h3>{title}</h3><p>{desc}</p><ArrowRight className="shortcut-arrow" size={18}/></a>)}</div></section>
    <div className="dashboard-lower">
      <section className="panel activity-panel"><div className="panel-heading"><div><h2>Recent activity</h2><p>Your recent SaluNex activity will appear here.</p></div><Clock3 size={19}/></div><div className="empty-state"><span><HeartPulse size={25}/></span><strong>No activity yet</strong><p>When you use SaluNex tools, your recent activity will be shown here.</p></div></section>
      <section className="panel guidance-panel"><span className="guidance-icon"><HeartPulse size={22}/></span><h3>Need help finding care?</h3><p>Start by exploring healthcare facilities or learning more about the services available.</p><Button to="#hospitals" variant="outline">Explore care options <ArrowRight size={15}/></Button></section>
    </div>
  </PortalLayout>;
}