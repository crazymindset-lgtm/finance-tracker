export function normalizeTransaction(transaction) {

  return {

    ...transaction,

    amount: Number(transaction.amount),

    bank:
      transaction.bank
        .trim(),

    category:
      transaction.category
        ?.trim(),

    type:
      transaction.type
        ?.toLowerCase(),

    fundingType:
      transaction.fundingType
        ?.toLowerCase()

  }

}