export function normalizeMerchantName(name) {

  if (!name) return ""

  return name
    .toLowerCase()
    .replace(/limited|ltd/gi, "")
    .replace(/[^\w\s]/g, "")
    .replace(/\s+/g, " ")
    .trim()

}