import merchantData from "./merchants.json"

export function getMerchantRegistry() {

    // Ensure the merchants array exists
    if (
        !merchantData ||
        !Array.isArray(merchantData.merchants)
    ) {

        console.warn(
            "Merchant registry is missing or invalid."
        )

        return []
    }

    return merchantData.merchants

}