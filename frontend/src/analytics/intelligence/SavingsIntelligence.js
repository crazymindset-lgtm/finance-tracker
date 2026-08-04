export function analyzeSavingsIntelligence(transactions = []) {

    const income = transactions
        .filter(t => t.type === "income")
        .reduce(
            (sum, t) =>
                sum + Number(t.amount || 0),
            0
        )

    const expense = transactions
        .filter(t => t.type === "expense")
        .reduce(
            (sum, t) =>
                sum + Number(t.amount || 0),
            0
        )

    const savings = income - expense

    const rate =
        income > 0
            ? (savings / income) * 100
            : 0

    return {

        savings,

        savingsRate:
            Math.round(rate),

        insights: [

            savings > 0
                ? "Positive savings."
                : "No savings."

        ]

    }

}