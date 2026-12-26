import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Camera,
  Bell,
  History,
  FileBarChart,
  ShieldCheck,
  Settings2
} from "lucide-react";

import logo from "../assets/indianoillogo.png";

const menuItems = [
  { name: "Main Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Camera Monitoring", path: "/cameras", icon: Camera },
  { name: "Alert Management", path: "/alerts", icon: Bell },
  { name: "Detection History", path: "/history", icon: History },
  { name: "Reports", path: "/reports", icon: FileBarChart },
  { name: "Settings", path: "/settings", icon: Settings2 }
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img src={logo} alt="IndianOil Logo" />
      </div>

      <div className="sidebar-menu">
        <span className="menu-heading">WORKSPACE</span>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <ShieldCheck size={18} />
        <div>
          <strong>Monitoring System</strong>
          <small><span className="online-dot" /> All services running</small>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;