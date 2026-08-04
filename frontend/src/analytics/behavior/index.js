import { analyzeSpendingBehavior } from "./SpendingBehavior";
import { analyzeIncomeBehavior } from "./IncomeBehavior";
import { analyzeBankingBehavior } from "./BankingBehavior";
import { analyzeMerchantBehavior } from "./MerchantBehavior";
import { analyzeBorrowingBehavior } from "./BorrowingBehavior";
import { analyzeFinancialDiscipline } from "./FinancialDiscipline";

export function analyzeBehavior(transactions = []) {

    return {

        spending:
            analyzeSpendingBehavior(transactions),

        income:
            analyzeIncomeBehavior(transactions),

        banking:
            analyzeBankingBehavior(transactions),

        merchant:
            analyzeMerchantBehavior(transactions),

        borrowing:
            analyzeBorrowingBehavior(transactions),

        discipline:
            analyzeFinancialDiscipline(transactions)

    };

}