export function analyzeBanks(transactions) {

    const bankTotals = {}

    for (const transaction of transactions) {

        if (!transaction.bank) continue

        bankTotals[transaction.bank] =
            (bankTotals[transaction.bank] || 0)
            + Number(transaction.amount)

    }

    return {

        banks: bankTotals,

        ranking:
            Object.entries(bankTotals)
                .sort(
                    (a, b) => b[1] - a[1]
                )

    }

}