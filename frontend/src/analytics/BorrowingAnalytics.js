export function analyzeBorrowing(transactions = []) {

    const borrowedTransactions = transactions.filter(
        transaction => transaction.fundingType === "borrowed"
    )

    const categoryTotals = {}

    let totalAmount = 0

    borrowedTransactions.forEach(transaction => {

        const category =
            transaction.category || "Other"

        categoryTotals[category] =
            (categoryTotals[category] || 0) +
            Number(transaction.amount)

        totalAmount += Number(transaction.amount)

    })

    const breakdown =
        Object.entries(categoryTotals).map(
            ([category, amount]) => ({

                category,

                amount

            })
        )

        .sort((a, b) => b.amount - a.amount)

    return {

        transactions: borrowedTransactions,

        breakdown,

        totalAmount,

        count: borrowedTransactions.length

    }

}