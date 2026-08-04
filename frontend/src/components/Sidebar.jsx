import { useState } from "react"
import { NavLink, Link } from "react-router-dom"

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const navItems = [
    { label: "Dashboard", icon: "📊", badge: null, to: "/" },
    { label: "Transactions", icon: "💳", badge: null, to: "/transactions" },
    { label: "Analytics", icon: "📈", badge: null, to: "/analytics" },
    { label: "Timeline", icon: "⏳", badge: null, to: "/timeline" },
    { label: "Insights", icon: "🔮", badge: null, to: "/insights" },
    { label: "Savings", icon: "💰", badge: null, to: "/savings" },
  ]

  const settingsItems = [
    { label: "Settings", icon: "⚙️", badge: null, to: "/settings" },
    { label: "Help & Support", icon: "❓", badge: null, to: "#" },
  ]

  return (
    <aside className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      {/* Header */}
      <div className="sidebar-header">
        <Link to="/" className="sidebar-logo">
          <div className="sidebar-logo-icon">💰</div>
          <span>Finance Behavior</span>
        </Link>
        <button
          className="sidebar-collapse-btn"
          onClick={() => setIsCollapsed(!isCollapsed)}
          title={isCollapsed ? "Expand" : "Collapse"}
        >
          {isCollapsed ? "→" : "←"}
        </button>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <div className="sidebar-nav-group">
          <div className="sidebar-nav-label">Main</div>
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `sidebar-nav-item ${isActive ? "active" : ""}`
              }
            >
              <span className="sidebar-nav-icon">{item.icon}</span>
              <span className="sidebar-nav-label-text">{item.label}</span>
              {item.badge && <span className="sidebar-nav-item-badge">{item.badge}</span>}
            </NavLink>
          ))}
        </div>

        <div className="sidebar-nav-group">
          <div className="sidebar-nav-label">Workspace</div>
          {settingsItems.map((item) => (
            item.to && item.to !== "#" ? (
              <NavLink key={item.label} to={item.to} className={({ isActive }) => `sidebar-nav-item ${isActive ? "active" : ""}`}>
                <span className="sidebar-nav-icon">{item.icon}</span>
                <span className="sidebar-nav-label-text">{item.label}</span>
                {item.badge && <span className="sidebar-nav-item-badge">{item.badge}</span>}
              </NavLink>
            ) : (
              <a key={item.label} href="#" className="sidebar-nav-item">
                <span className="sidebar-nav-icon">{item.icon}</span>
                <span className="sidebar-nav-label-text">{item.label}</span>
                {item.badge && <span className="sidebar-nav-item-badge">{item.badge}</span>}
              </a>
            )
          ))}
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="sidebar-bottom">
        <button className="sidebar-theme-toggle">
          <span className="sidebar-theme-toggle-icon">🌙</span>
          <span>Dark Mode</span>
        </button>

        <div className="sidebar-profile">
          <div className="sidebar-profile-avatar">U</div>
          <div className="sidebar-profile-info">
            <div className="sidebar-profile-name">User Account</div>
            <div className="sidebar-profile-role">Premium</div>
          </div>
          <button
            className="sidebar-profile-menu"
            title="Profile Menu"
          >
            ⋮
          </button>
        </div>
      </div>
    </aside>
  )
}