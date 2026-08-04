export function detectRisks(behavior) {

    const risks = [];

    if (
        behavior.borrowing.totalBorrowed > 10000
    ) {
        risks.push(
            "High borrowing level detected."
        );
    }

    if (
        behavior.spending.totalSpent >
        behavior.income.totalIncome
    ) {
        risks.push(
            "Expenses exceed income."
        );
    }

    if (
        behavior.discipline.score < 50
    ) {
        risks.push(
            "Financial discipline is declining."
        );
    }

    return risks;

}