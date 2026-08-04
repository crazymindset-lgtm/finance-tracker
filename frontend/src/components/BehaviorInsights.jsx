export default function BehaviorInsights({

  health,
  category,
  bank,
  overdraft

}) {

  function healthLabel() {

    if (health >= 80)
      return "Excellent"

    if (health >= 60)
      return "Stable"

    if (health >= 40)
      return "Watch Spending"

    return "Risk Zone"

  }

  return (

    <div className="card">

      <h2>
        Financial Intelligence
      </h2>

      <p>
        Health:
        <strong>
          {" "}
          {health}/100
        </strong>
      </p>

      <p>
        Status:
        <strong>
          {" "}
          {healthLabel()}
        </strong>
      </p>

      <p>
        Top Category:
        <strong>
          {" "}
          {category}
        </strong>
      </p>

      <p>
        Main Bank:
        <strong>
          {" "}
          {bank}
        </strong>
      </p>

      <p>
        Overdraft:
        <strong>
          {" "}
          {overdraft
            ? "Detected"
            : "Not detected"}
        </strong>
      </p>

    </div>

  )

}