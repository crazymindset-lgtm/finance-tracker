import { useTransactionsContext } from "../contexts/TransactionsContext"

import {
  calculateSummary,
  financialHealth
} from "../utils/analytics"

export default function Savings() {

  const { transactions } = useTransactionsContext()

  const summary = calculateSummary(transactions)

  const health = financialHealth(transactions)

  const estimatedSavings = Math.max(summary.balance, 0)

  const savingsRate =
    summary.income > 0
      ? ((estimatedSavings / summary.income) * 100).toFixed(1)
      : 0

  const goalStatus =
    estimatedSavings <= 0
      ? "Needs Improvement"
      : estimatedSavings < 10000
      ? "Growing"
      : "Excellent"

  return (

    <div className="page-container">

      <div className="page-header">

        <h1>Savings Center</h1>

        <p>
          Monitor your savings performance and build long-term financial wealth.
        </p>

      </div>


      <div className="kpi-grid">

        <div className="card">

          <h3>Estimated Savings</h3>

          <h1>
            KES {estimatedSavings.toLocaleString()}
          </h1>

        </div>


        <div className="card">

          <h3>Savings Rate</h3>

          <h1>
            {savingsRate}%
          </h1>

        </div>


        <div className="card">

          <h3>Monthly Surplus</h3>

          <h1>
            KES {summary.balance.toLocaleString()}
          </h1>

        </div>


        <div className="card">

          <h3>Goal Status</h3>

          <h1>{goalStatus}</h1>

        </div>

      </div>


      <div
        className="card"
        style={{ marginTop: "25px" }}
      >

        <h2>Savings Goals</h2>

        <p>

          No savings goals have been created yet.

        </p>

        <p>

          Future versions of FinSight will allow you to:

        </p>

        <ul>

          <li>Create multiple savings goals</li>

          <li>Track emergency funds</li>

          <li>Monitor investment progress</li>

          <li>Receive AI savings recommendations</li>

          <li>Forecast goal completion dates</li>

        </ul>

      </div>


      <div
        className="card"
        style={{ marginTop: "25px" }}
      >

        <h2>Financial Wellness</h2>

        <p>

          Financial Health Score:
          <strong> {health}/100</strong>

        </p>

        <p>

          {

            health >= 80

              ? "Excellent. Your current financial position supports consistent saving."

              : health >= 60

              ? "Good. Increasing savings and reducing discretionary expenses will improve your financial resilience."

              : "Your current financial position requires attention before aggressive saving."

          }

        </p>

      </div>


      <div
        className="card"
        style={{ marginTop: "25px" }}
      >

        <h2>Planned Savings Features</h2>

        <ul>

          <li>✅ Savings Goals</li>

          <li>✅ Emergency Fund Tracker</li>

          <li>✅ Investment Portfolio</li>

          <li>✅ Monthly Saving Targets</li>

          <li>✅ AI Saving Recommendations</li>

          <li>✅ Goal Completion Forecast</li>

          <li>✅ Retirement Planner</li>

          <li>✅ Wealth Growth Projection</li>

        </ul>

      </div>

    </div>

  )

}