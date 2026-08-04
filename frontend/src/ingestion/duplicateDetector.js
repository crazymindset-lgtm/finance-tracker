export default function duplicateDetector(
  transaction,
  existingTransactions
) {

  return existingTransactions.some(existing =>

    existing.amount === transaction.amount &&

    existing.date === transaction.date &&

    existing.type === transaction.type &&

    existing.bank === transaction.bank

  )

}