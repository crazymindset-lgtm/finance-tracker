import { generateRecommendations } from "./RecommendationEngine";
import { detectRisks } from "./RiskDetector";
import { detectOpportunities } from "./OpportunityDetector";

export function financialCoach(behavior) {

    return {

        recommendations:
            generateRecommendations(behavior),

        opportunities:
            detectOpportunities(behavior),

        risks:
            detectRisks(behavior)

    };

}