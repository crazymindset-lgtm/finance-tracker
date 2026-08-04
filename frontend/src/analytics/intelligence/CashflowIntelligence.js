export function analyzeCashflowIntelligence(transactions = []) {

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

    const net = income - expense

    return {

        income,

        expense,

        netCashFlow: net,

        status:
            net >= 0
                ? "Positive"
                : "Negative",

        insights: [

            net >= 0
                ? "Healthy cashflow."
                : "Expenses exceed income."

        ]

    }

}