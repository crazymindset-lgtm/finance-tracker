export function analyzeMerchants(transactions) {

    const merchantTotals = {}

    for (const transaction of transactions) {

        if (!transaction.merchant) continue

        merchantTotals[
            transaction.merchant.name
        ] =
            (merchantTotals[
                transaction.merchant.name
            ] || 0)
            + Number(transaction.amount)

    }

    const rankedMerchants =
        Object.entries(merchantTotals)
            .sort(
                (a, b) => b[1] - a[1]
            )

    return {

        merchantTotals,

        rankedMerchants,

        topMerchant:
            rankedMerchants[0]?.[0],

        topMerchantSpend:
            rankedMerchants[0]?.[1]

    }

}