import { analyzeSpendingIntelligence } from "./SpendingIntelligence"
import { analyzeIncomeIntelligence } from "./IncomeIntelligence"
import { analyzeMerchantIntelligence } from "./MerchantIntelligence"
import { analyzeDebtIntelligence } from "./DebtIntelligence"
import { analyzeSavingsIntelligence } from "./SavingsIntelligence"
import { analyzeCashflowIntelligence } from "./CashflowIntelligence"

export function analyzeFinancialIntelligence(transactions = []) {

    return {

        spending:
            analyzeSpendingIntelligence(transactions),

        income:
            analyzeIncomeIntelligence(transactions),

        merchant:
            analyzeMerchantIntelligence(transactions),

        debt:
            analyzeDebtIntelligence(transactions),

        savings:
            analyzeSavingsIntelligence(transactions),

        cashflow:
            analyzeCashflowIntelligence(transactions)

    }

}