export function analyzeSpendingIntelligence(transactions = []) {

    const expenses = transactions.filter(
        t => t.type === "expense"
    )

    const totalExpense = expenses.reduce(
        (sum, t) => sum + Number(t.amount || 0),
        0
    )

    const categories = {}

    expenses.forEach(tx => {
        const category = tx.category || "Other"

        categories[category] =
            (categories[category] || 0) +
            Number(tx.amount || 0)
    })

    const highestCategory =
        Object.entries(categories)
            .sort((a, b) => b[1] - a[1])[0]

    return {

        totalExpense,

        topCategory:
            highestCategory?.[0] || "None",

        topCategoryAmount:
            highestCategory?.[1] || 0,

        spendingCategories: categories,

        insights: [

            highestCategory
                ? `Most spending goes to ${highestCategory[0]}.`
                : "No spending data."

        ]

    }

}