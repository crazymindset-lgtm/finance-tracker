export default function Sidebar() {
  return (
    <div className="sidebar">

      {/* Logo / Title */}
      <div>
        <h2>💰 FBD</h2>
        <p className="muted">Finance Intelligence</p>
      </div>

      <hr style={{ opacity: 0.1 }} />

      {/* Navigation Links */}
      <nav style={{ display: "flex", flexDirection: "column", gap: "12px" }}>

        <button>📊 Dashboard</button>
        <button>💳 Transactions</button>
        <button>📈 Analytics</button>
        <button>💰 Savings</button>
        <button>⏳ Timeline</button>
        <button>🔮 Predictions</button>
        <button>📄 Reports</button>
        <button>⚙️ Settings</button>

      </nav>

      {/* Footer */}
      <div style={{ marginTop: "auto" }}>
        <p className="muted">v1.0 Financial AI System</p>
      </div>

    </div>
  )
}