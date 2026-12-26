import { Bell, UserRound } from "lucide-react";
import { Link } from "react-router-dom";

function Header({ title, subtitle }) {
  return (
    <header className="topbar">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>

      <div className="topbar-actions">
        <span className="status-pill">
          <span className="online-dot"></span>
          System Online
        </span>

        <Link className="icon-button notification-button" to="/alerts" aria-label="View alerts">
          <Bell size={19} />
          <span className="notification-dot" />
        </Link>

        <button className="icon-button profile-button" aria-label="User profile" title="Safety operator">
          <UserRound size={19} />
        </button>
      </div>
    </header>
  );
}

export default Header;