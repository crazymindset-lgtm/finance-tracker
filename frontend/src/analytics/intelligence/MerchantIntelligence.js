export function analyzeMerchantIntelligence(transactions = []) {

    const merchants = {}

    transactions.forEach(tx => {

        if (!tx.merchantName) return

        merchants[tx.merchantName] =
            (merchants[tx.merchantName] || 0) +
            Number(tx.amount || 0)

    })

    const ranking =
        Object.entries(merchants)
            .sort((a, b) => b[1] - a[1])

    return {

        merchants,

        favouriteMerchant:
            ranking[0]?.[0] || "None",

        insights: ranking.length
            ? [`You spend most at ${ranking[0][0]}.`]
            : []

    }

}