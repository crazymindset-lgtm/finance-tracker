import { useState } from "react"

import ChartCard from "../components/ChartContainer"
import KPIcard from "../components/KPIcard"
import { analyzeFinancialData } from "../analytics"

import {
  financialHealthScore,
  generateAlerts,
  mostUsedCategory,
  overdraftUsed
} from "../utils/analytics"

export default function Analytics() {

  const [transactions] = useState([

    {
      id: 1,
      amount: 5000,
      type: "income",
      category: "Salary",
      bank: "KCB",
      source: "Employer",
      fundingType: "bank"
    },

    {
      id: 2,
      amount: 1200,
      type: "expense",
      category: "Food",
      bank: "Equity",
      source: "Equity",
      fundingType: "bank"
    },

    {
      id: 3,
      amount: 800,
      type: "expense",
      category: "Transport",
      bank: "KCB",
      source: "KCB",
      fundingType: "bank"
    },

    {
      id: 4,
      amount: 2000,
      type: "income",
      category: "Freelance",
      bank: "Equity",
      source: "Client",
      fundingType: "bank"
    },

    // OVERDRAFT SAMPLE

    {
      id: 5,
      amount: 600,
      type: "expense",
      category: "Transport",
      bank: "Fuliza",
      source: "Fuliza",
      fundingType: "borrowed"
    }

  ])

  const analytics = analyzeFinancialData(transactions)
  const cashFlow = analytics.cashFlow
  const spending = analytics.spending
  const merchants = analytics.merchants
  const banking = analytics.banking

  const health =
    financialHealthScore(
      transactions
    )

  const alerts =
    generateAlerts(
      transactions
    )

  const category =
    mostUsedCategory(
      transactions
    )

  const overdraft =
    overdraftUsed(
      transactions
    )

  return (

    <div>

      <h1>
        Analytics Dashboard
      </h1>

      {/* KPI STRIP */}

      <div className="kpi-grid">

        <KPIcard
          title="Health Score"
          value={`${health}/100`}
        />

        <KPIcard
          title="Most Used Category"
          value={category}
        />

        <KPIcard
          title="Top Merchant"
          value={merchants.topMerchant || "N/A"}
        />

        <KPIcard
          title="Most Used Bank"
          value={banking.ranking[0]?.[0] || "N/A"}
        />

      </div>

      {/* HEALTH */}

      <div
        className="card"
        style={{
          marginTop: "20px"
        }}
      >

        <h2>
          Financial Health
        </h2>

        <h1
          style={{
            color:
              health >= 70
                ? "#22c55e"
                : "#f59e0b"
          }}
        >

          {health}/100

        </h1>

      </div>

      {/* ALERTS */}

      <div
        className="card"
        style={{
          marginTop: "20px"
        }}
      >

        <h2>
          Behavioral Alerts
        </h2>

        {

          alerts.length

            ?

            alerts.map(
              (
                alert,
                i
              ) => (

                <p
                  key={i}
                >

                  • {alert}

                </p>

              )
            )

            :

            <p>
              No alerts yet
            </p>

        }

      </div>

      {/* CHARTS */}

      <div
        style={{
          marginTop:
            "25px"
        }}
      >

        <ChartCard

          title="Spending Concentration"

          data={spending}

          type="pie"

          dataKey="percentage"

          xKey="category"

        />

        <ChartCard

          title="Category Distribution"

          data={spending}

          type="bar"

          dataKey="percentage"

          xKey="category"

        />

      </div>

      {/* SYSTEM STATUS */}

      <div
        className="card"
        style={{
          marginTop:
            "25px"
        }}
      >

        <h3>

          Intelligence Engine Status

        </h3>

        <p>
          Transaction Engine ✓
        </p>

        <p>
          Behavior Analysis ✓
        </p>

        <p>
          Overdraft Detection ✓
        </p>

        <p>
          Prediction Layer ⏳
        </p>

        <p>
          Automatic Bank Parsing ⏳
        </p>

      </div>

    </div>

  )

}