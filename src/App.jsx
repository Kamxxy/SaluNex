import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import PatientDashboard from "./pages/PatientDashboard";
import PractitionerDashboard from "./pages/PractitionerDashboard";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/patient/login" element={<Auth role="patient" mode="login" />} />
      <Route path="/patient/register" element={<Auth role="patient" mode="register" />} />
      <Route path="/practitioner/login" element={<Auth role="practitioner" mode="login" />} />
      <Route path="/practitioner/register" element={<Auth role="practitioner" mode="register" />} />
      <Route path="/patient/dashboard" element={<PatientDashboard />} />
      <Route path="/practitioner/dashboard" element={<PractitionerDashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}