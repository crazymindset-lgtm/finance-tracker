import { validateTransaction } from "./ValidationEngine";
import { normalizeTransaction } from "./NormalizationEngine";

import { normalizeMerchantName } from "./merchants/merchantNormalizer";
import { identifyMerchant } from "./merchants/merchantEngine";

import { categorizeTransaction } from "./CategorizationEngine";

export function ingestTransaction(rawTransaction) {

    //----------------------------------------
    // STEP 1
    // Validation
    //----------------------------------------

    const validated =
        validateTransaction(rawTransaction);

    if (!validated.valid) {

        throw new Error(

            validated.message ||

            "Transaction validation failed"

        );

    }

    //----------------------------------------
    // STEP 2
    // Normalization
    //----------------------------------------

    const normalized =
        normalizeTransaction(validated.transaction);

    //----------------------------------------
    // STEP 3
    // Merchant Name
    //----------------------------------------

    const merchantName =
        normalizeMerchantName(

            normalized.merchant ||

            normalized.description ||

            normalized.reference ||

            normalized.source ||

            normalized.bank ||

            ""

        );

    //----------------------------------------
    // STEP 4
    // Merchant Detection
    //----------------------------------------

    const merchant =
        identifyMerchant(merchantName);

    //----------------------------------------
    // STEP 5
    // Enrichment
    //----------------------------------------

    const enrichedTransaction = {

        ...normalized,

        id:

            normalized.id ??

            crypto.randomUUID(),

        createdAt:

            normalized.createdAt ??

            new Date().toISOString(),

        updatedAt:
            new Date().toISOString(),

        merchant,

        merchantId:

            merchant?.id ??

            null,

        merchantName:

            merchant?.name ??

            merchantName,

        merchantIndustry:

            merchant?.industry ??

            null,

        merchantCategory:

            merchant?.category ??

            null,

        merchantSubcategory:

            merchant?.subcategory ??

            null

    };

    //----------------------------------------
    // STEP 6
    // Categorization
    //----------------------------------------

    const categorized =
        categorizeTransaction(

            enrichedTransaction

        );

    //----------------------------------------
    // STEP 7
    // Final Safety
    //----------------------------------------

    return {

        id:

            categorized.id ??

            crypto.randomUUID(),

        createdAt:

            categorized.createdAt ??

            new Date().toISOString(),

        updatedAt:
            categorized.updatedAt ??
            new Date().toISOString(),

        ...categorized

    };

}