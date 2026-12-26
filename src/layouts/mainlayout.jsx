import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import Dashboard from "../pages/dashboard";
import CameraMonitoring from "../pages/cameramonitoring";
import AlertManagement from "../pages/alertmanagement";
import DetectionHistory from "../pages/detectionhistory";
import Reports from "../pages/reports";
import Settings from "../pages/settings";

const pages = {
  "/": ["AI Fire & Smoke Monitoring System", ""],
  "/cameras": ["Camera Monitoring", "Live camera feeds and connection status"],
  "/alerts": ["Alert Management", "Monitor, acknowledge and resolve detection alerts"],
  "/history": ["Detection History", "Past detection records and statistics"],
  "/reports": ["Reports", "Detection analytics and report exports"],
  "/settings": ["Settings", "Camera configuration and system preferences"],
};

export default function MainLayout() {
  const location = useLocation();
  const [title, subtitle] = pages[location.pathname] ?? pages["/"];
  const isDashboard = location.pathname === "/";

  return (
    <div className={`app-shell ${isDashboard ? "dashboard-shell" : ""}`}>
      <Sidebar />
      <main className="main-content">
        <Header title={title} subtitle={subtitle} />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/cameras" element={<CameraMonitoring />} />
            <Route path="/alerts" element={<AlertManagement />} />
            <Route path="/history" element={<DetectionHistory />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
