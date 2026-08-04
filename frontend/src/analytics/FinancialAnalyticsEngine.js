import { analyzeCashFlow } from "./CashFlowAnalytics"
import { analyzeSpending } from "./SpendingAnalytics"
import { analyzeIncome } from "./IncomeAnalytics"
import { analyzeMerchants } from "./MerchantAnalytics"
import { analyzeBanks } from "./BankingAnalytics"
import { analyzeBorrowing } from "./BorrowingAnalytics"

export function analyzeFinancialData(transactions = []) {

    const cashFlow =
        analyzeCashFlow(transactions)

    const spending =
        analyzeSpending(transactions)

    const income =
        analyzeIncome(transactions)

    const merchants =
        analyzeMerchants(transactions)

    const banking =
        analyzeBanks(transactions)

    const borrowed =
        analyzeBorrowing(transactions)

    return {

        cashFlow,

        spending,

        income,

        merchants,

        banking,

        borrowed

    }

}