import ChartCard from "../ChartContainer"

export default function LineChartCard(props) {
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
