import { ArrowRight, CalendarDays, ClipboardList, Users, Clock3, ShieldCheck, UserRound, Info } from "lucide-react";
import PortalLayout from "../components/PortalLayout";
import Button from "../components/Button";

export default function PractitionerDashboard() {
  return <PortalLayout role="practitioner">
    <div className="dashboard-welcome"><div><span className="eyebrow">PRACTITIONER OVERVIEW</span><h1>Welcome, Dr. Olivia <span>👋</span></h1><p>Here is an overview of your professional workspace.</p></div><span className="verification-pending"><Clock3 size={15}/> Verification pending</span></div>
    <div className="notice-card practitioner-notice"><Info size={19}/><p><strong>Demo practitioner account</strong><br/>This prototype does not verify professional credentials or enable real patient consultations. Practitioner profiles must be reviewed before being presented as verified.</p></div>
    <div className="stat-grid"><div className="stat-card"><span className="stat-icon blue"><Users size={20}/></span><small>Patient connections</small><strong>—</strong><span>Not available in demo</span></div><div className="stat-card"><span className="stat-icon green"><CalendarDays size={20}/></span><small>Appointments</small><strong>—</strong><span>Feature coming later</span></div><div className="stat-card"><span className="stat-icon purple"><ClipboardList size={20}/></span><small>Consultation requests</small><strong>—</strong><span>Feature coming later</span></div></div>
    <div className="dashboard-lower practitioner-lower">
      <section className="panel activity-panel"><div className="panel-heading"><div><h2>Get your profile ready</h2><p>Complete these steps before your profile can be published.</p></div><UserRound size={19}/></div><div className="checklist"><div><span className="check-number">1</span><p><strong>Add professional details</strong><small>Enter your speciality and professional bio.</small></p><span className="task-status">To do</span></div><div><span className="check-number">2</span><p><strong>Submit credentials</strong><small>Provide documents for verification.</small></p><span className="task-status">To do</span></div><div><span className="check-number">3</span><p><strong>Set availability</strong><small>Share when you may be available.</small></p><span className="task-status">Later</span></div></div></section>
      <section className="panel guidance-panel"><span className="guidance-icon"><ShieldCheck size={22}/></span><h3>Professional trust matters</h3><p>Only appropriately reviewed and verified practitioners should be listed as verified on SaluNex.</p><Button variant="outline">Profile setup <ArrowRight size={15}/></Button></section>
    </div>
  </PortalLayout>;
}