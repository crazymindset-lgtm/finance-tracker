export default function Navbar() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "20px",
        padding: "10px 0",
      }}
    >

      {/* Left: Page Title */}
      <div>
        <h2 style={{ margin: 0 }}>Dashboard</h2>
        <p className="muted" style={{ margin: 0 }}>
          Financial Behavior Overview
        </p>
      </div>

      {/* Center: Search */}
      <div>
        <input
          placeholder="Search transactions, banks, categories..."
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.1)",
            background: "#111a2e",
            color: "white",
            width: "300px",
            outline: "none",
          }}
        />
      </div>

      {/* Right: User Area */}
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>

        <span style={{ fontSize: "18px" }}>🔔</span>

        <div
          style={{
            width: "35px",
            height: "35px",
            borderRadius: "50%",
            background: "#22c55e",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
            color: "black",
          }}
        >
          U
        </div>

      </div>

    </div>
  )
}