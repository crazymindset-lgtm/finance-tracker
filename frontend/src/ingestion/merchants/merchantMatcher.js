import { getMerchantRegistry } from "./merchantRegistry"

export function matchMerchant(transaction) {

  const registry = getMerchantRegistry()

  const searchableText = [
    transaction.bank,
    transaction.source,
    transaction.description,
    transaction.reference
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()

  for (const merchant of registry) {

    const found = merchant.aliases.some(alias =>
      searchableText.includes(alias.toLowerCase())
    )

    if (found) {
      return merchant
    }
  }

  return null
}