export default function KPIcard({ title, value }) {
  return (
    <div className="card">

      <p className="muted" style={{ margin: 0 }}>
        {title}
      </p>

      <h2 style={{ marginTop: "10px" }}>
        {value}
      </h2>

    </div>
  )
}