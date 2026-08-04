import { useTransactionsContext } from "../contexts/TransactionsContext"

import {
  financialHealth,
  mostUsedCategory,
  mostUsedBank,
  overdraftUsed,
  highestExpense,
  averageTransaction,
  calculateSummary
} from "../utils/analytics"

export default function Insights() {

  const { transactions } = useTransactionsContext()

  const summary = calculateSummary(transactions)

  const health = financialHealth(transactions)

  const category = mostUsedCategory(transactions)

  const bank = mostUsedBank(transactions)

  const borrowed = overdraftUsed(transactions)

  const largestExpense = highestExpense(transactions)

  const average = averageTransaction(transactions)

  const recommendations = []

  if (summary.expense > summary.income) {
    recommendations.push(
      "Your spending exceeds your income. Consider reducing discretionary expenses."
    )
  }

  if (health >= 80) {
    recommendations.push(
      "Excellent financial discipline. Maintain your current spending habits."
    )
  }

  if (health < 80 && health >= 60) {
    recommendations.push(
      "Your finances are stable but there is room to improve savings."
    )
  }

  if (health < 60) {
    recommendations.push(
      "Your financial health requires attention. Reduce expenses or increase income."
    )
  }

  if (borrowed !== "None") {
    recommendations.push(
      "Borrowed money is being used for spending. Monitor overdraft dependence carefully."
    )
  }

  return (

    <div className="page-container">

      <div className="page-header">

        <h1>Financial Insights</h1>

        <p>
          Personalized behavioral intelligence generated from your transaction history.
        </p>

      </div>


      <div className="kpi-grid">

        <div className="card">
          <h3>Financial Health</h3>
          <h1>{health}/100</h1>
        </div>

        <div className="card">
          <h3>Top Spending Category</h3>
          <h2>{category}</h2>
        </div>

        <div className="card">
          <h3>Primary Institution</h3>
          <h2>{bank}</h2>
        </div>

        <div className="card">
          <h3>Borrowed Spending</h3>
          <h2>{borrowed}</h2>
        </div>

      </div>


      <div
        className="card"
        style={{ marginTop: "25px" }}
      >

        <h2>Behavior Summary</h2>

        <p>
          Total Income: <strong>KES {summary.income.toLocaleString()}</strong>
        </p>

        <p>
          Total Expenses: <strong>KES {summary.expense.toLocaleString()}</strong>
        </p>

        <p>
          Net Cash Flow: <strong>KES {summary.balance.toLocaleString()}</strong>
        </p>

        <p>
          Average Transaction: <strong>KES {average.toLocaleString()}</strong>
        </p>

      </div>


      <div
        className="card"
        style={{ marginTop: "25px" }}
      >

        <h2>Largest Expense</h2>

        {

          largestExpense ?

          <>

            <p>

              <strong>Category:</strong>{" "}
              {largestExpense.category}

            </p>

            <p>

              <strong>Amount:</strong>{" "}
              KES {Number(largestExpense.amount).toLocaleString()}

            </p>

            <p>

              <strong>Bank:</strong>{" "}
              {largestExpense.bank}

            </p>

          </>

          :

          <p>No expenses recorded yet.</p>

        }

      </div>


      <div
        className="card"
        style={{ marginTop: "25px" }}
      >

        <h2>AI Recommendations</h2>

        {

          recommendations.length ?

          recommendations.map((item, index) => (

            <p key={index}>

              • {item}

            </p>

          ))

          :

          <p>

            Continue recording transactions to unlock personalized insights.

          </p>

        }

      </div>


      <div
        className="card"
        style={{ marginTop: "25px" }}
      >

        <h2>Future Intelligence Modules</h2>

        <ul>

          <li>Cash flow forecasting</li>

          <li>Fraud & anomaly detection</li>

          <li>Subscription tracking</li>

          <li>Financial habit scoring</li>

          <li>Budget recommendations</li>

          <li>Spending prediction</li>

          <li>Investment readiness score</li>

          <li>Savings opportunity detection</li>

        </ul>

      </div>

    </div>

  )

}