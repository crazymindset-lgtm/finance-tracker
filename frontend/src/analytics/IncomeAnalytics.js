export function analyzeIncome(transactions) {

    const income =
        transactions.filter(
            t => t.type === "income"
        )

    const sourceTotals = {}

    for (const transaction of income) {

        const source =
            transaction.source || "Unknown"

        sourceTotals[source] =
            (sourceTotals[source] || 0)
            + Number(transaction.amount)

    }

    return {

        totalIncome:
            income.reduce(
                (sum, t) =>
                    sum + Number(t.amount),
                0
            ),

        incomeSources:
            sourceTotals,

        sourceRanking:
            Object.entries(sourceTotals)
                .sort(
                    (a, b) => b[1] - a[1]
                )

    }

}