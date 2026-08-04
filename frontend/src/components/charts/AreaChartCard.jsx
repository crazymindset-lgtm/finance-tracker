import ChartCard from "../ChartContainer"

export default function AreaChart(props) {
  // ChartContainer doesn't implement Area specifically; use line as fallback
  const dataKey = props.dataKey ?? "value"
  const xKey = props.xKey ?? "name"

  return (
    <ChartCard
      {...props}
      type="line"
      dataKey={dataKey}
      xKey={xKey}
    />
  )
}
