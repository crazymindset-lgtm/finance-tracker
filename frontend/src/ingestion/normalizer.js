export default function normalizer(transaction) {

  return {

    id: transaction.id ?? Date.now(),

    amount: Number(transaction.amount ?? 0),

    type: transaction.type?.toLowerCase(),

    category: transaction.category?.trim(),

    bank: transaction.bank?.trim(),

    date: transaction.date,

    source: transaction.source ?? transaction.bank,

    fundingType: transaction.fundingType ?? "bank",

    fundingSource: transaction.fundingSource ?? null

  }

}