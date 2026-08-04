export function analyzeDebtIntelligence(transactions = []) {

    const borrowed = transactions.filter(
        t => t.fundingType === "borrowed"
    )

    const totalBorrowed =
        borrowed.reduce(
            (sum, t) =>
                sum + Number(t.amount || 0),
            0
        )

    return {

        totalBorrowed,

        borrowingCount:
            borrowed.length,

        status:
            totalBorrowed > 0
                ? "Borrowing detected"
                : "No borrowing",

        insights: totalBorrowed
            ? [
                "Borrowed money is being used."
            ]
            : []

    }

}