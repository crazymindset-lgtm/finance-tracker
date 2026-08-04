import ChartCard from "../ChartContainer"

export default function BarChartCard(props) {
  const dataKey = props.dataKey ?? "value"
  const xKey = props.xKey ?? "month"

  return (
    <ChartCard
      {...props}
      type="bar"
      dataKey={dataKey}
      xKey={xKey}
    />
  )
}
