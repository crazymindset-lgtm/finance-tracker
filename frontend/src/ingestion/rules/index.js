import borrowing from "./finance/borrowing"
import investments from "./finance/investments"
import savings from "./finance/savings"

import income from "./income/income"
import freelance from "./income/freelance"
import dividends from "./income/dividends"

import merchant from "./merchants/merchant"

import grocery from "./spending/grocery"
import shopping from "./spending/shopping"
import transport from "./spending/transport"
import housing from "./spending/housing"
import healthcare from "./spending/healthcare"
import education from "./spending/education"
import entertainment from "./spending/entertainment"
import utilities from "./spending/utilities"

const rules = [
  // Finance
  borrowing,
  investments,
  savings,

  // Income
  income,
  freelance,
  dividends,

  // Spending
  grocery,
  shopping,
  transport,
  housing,
  healthcare,
  education,
  entertainment,
  utilities,

  // Merchants
  merchant
]

export default rules