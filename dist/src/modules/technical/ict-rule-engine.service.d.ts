export declare class IctRuleEngineService {
    evaluate(parsedSignal: any): {
        isTrendAligned: boolean;
        hasConfluence: any;
        hasValueArea: any;
        isPremiumDiscountValid: boolean;
    };
    private validatePremiumDiscount;
}
