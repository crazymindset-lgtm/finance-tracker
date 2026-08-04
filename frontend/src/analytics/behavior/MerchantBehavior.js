export function analyzeMerchantBehavior(transactions = []) {

    const merchants = {};

    transactions.forEach(tx => {

        if (!tx.merchantName) return;

        merchants[tx.merchantName] =
            (merchants[tx.merchantName] || 0) +
            Number(tx.amount);

    });

    const favouriteMerchant =
        Object.entries(merchants)
            .sort((a, b) => b[1] - a[1])[0];

    return {

        merchantTotals: merchants,

        favouriteMerchant:
            favouriteMerchant?.[0] || "None"

    };

}