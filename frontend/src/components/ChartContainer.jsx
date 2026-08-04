import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts"

export default function ChartCard({ title, data = [], type = "bar", dataKey, xKey }) {
  const safeData = Array.isArray(data) ? data : []

  return (
    <div className="card" style={{ marginTop: "20px" }}>

      <h3>{title}</h3>

      <div style={{ width: "100%", height: 300 }}>

        <ResponsiveContainer width="100%" height="100%">

          {type === "bar" && (
            <BarChart data={safeData}>
              <XAxis dataKey={xKey} />
              <YAxis />
              <Tooltip />
              <Bar dataKey={dataKey} fill="#22c55e" />
            </BarChart>
          )}

          {type === "line" && (
            <LineChart data={safeData}>
              <XAxis dataKey={xKey} />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey={dataKey} stroke="#22c55e" />
            </LineChart>
          )}

          {type === "pie" && (
            <PieChart>
              <Pie data={safeData} dataKey={dataKey} nameKey={xKey} outerRadius={100}>
                {safeData.map((_, index) => (
                  <Cell key={index} fill={["#22c55e", "#f59e0b", "#ef4444", "#3b82f6"][index % 4]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          )}

        </ResponsiveContainer>

      </div>

    </div>
  )
}