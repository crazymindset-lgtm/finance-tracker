import ChartCard from "../ChartContainer"

export default function PieChartCard(props) {
  const dataKey = props.dataKey ?? "value"
  const xKey = props.xKey ?? "name"

  return (
    <ChartCard
      {...props}
      type="pie"
      dataKey={dataKey}
      xKey={xKey}
    />
  )
}
