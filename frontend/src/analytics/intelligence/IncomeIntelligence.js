export function analyzeIncomeIntelligence(transactions = []) {

    const income = transactions.filter(
        t => t.type === "income"
    )

    const totalIncome = income.reduce(
        (sum, t) => sum + Number(t.amount || 0),
        0
    )

    const averageIncome =
        income.length
            ? totalIncome / income.length
            : 0

    return {

        totalIncome,

        averageIncome,

        incomeSources:
            [...new Set(
                income.map(i => i.bank)
            )],

        insights: [

            totalIncome > 0
                ? "Income detected."
                : "No income recorded."

        ]

    }

}