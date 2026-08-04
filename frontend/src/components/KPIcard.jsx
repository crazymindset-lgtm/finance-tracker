import { useEffect, useRef } from "react"

export default function KPICard({ title, value, trend, icon = "📊", color = "primary" }) {
  const valueRef = useRef(null)

  useEffect(() => {
    if (!valueRef.current || !value) return

    const numericValue = parseInt(String(value).replace(/\D/g, ""), 10) || 0
    const parts = String(value).split(/(\d+)/)

    const animateCounter = () => {
      let current = 0
      const step = Math.ceil(numericValue / 30)

      const timer = setInterval(() => {
        current += step
        if (current >= numericValue) {
          current = numericValue
          clearInterval(timer)
        }

        const display = parts[0] + current + (parts[2] || "")
        if (valueRef.current) {
          valueRef.current.textContent = display
        }
      }, 30)

      return () => clearInterval(timer)
    }

    return animateCounter()
  }, [value])

  const trendIcon = trend?.includes("↑") || trend?.includes("Improving") ? "📈" : "📉"
  const trendClass = trend?.includes("Improving") || trend?.includes("↑") ? "positive" : trend?.includes("Lower") || trend?.includes("↓") ? "negative" : "neutral"

  return (
    <div className="kpi-card card-stagger">
      <div className="kpi-card-header">
        <div className="kpi-card-icon" style={{ backgroundColor: `var(--color-${color}-light)` }}>
          {icon}
        </div>
      </div>

      <div className="kpi-card-title">{title}</div>

      <div className="kpi-card-value counter" ref={valueRef}>
        {value}
      </div>

      {trend && (
        <div className={`kpi-card-trend ${trendClass}`}>
          <span className="kpi-card-trend-icon">{trendIcon}</span>
          <span>{trend}</span>
        </div>
      )}
    </div>
  )
}