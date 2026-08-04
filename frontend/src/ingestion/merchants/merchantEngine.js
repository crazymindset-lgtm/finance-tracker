import { matchMerchant } from "./merchantMatcher"
import { normalizeMerchantName } from "./merchantNormalizer"

export function identifyMerchant(transaction) {

  const merchant = matchMerchant(transaction)

  if (!merchant) {
    return transaction
  }

  return {

    ...transaction,

    merchantId: merchant.id,

    merchantName: normalizeMerchantName(
      merchant.name
    ),

    merchantCategory: merchant.category,

    merchantSubcategory: merchant.subcategory,

    merchantIndustry: merchant.industry,

    merchantCountry: merchant.country,

    merchantConfidence: merchant.confidence

  }

}