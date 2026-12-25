export const REVIEW_SERVICES = ["bitrix24", "amocrm", "1c", "moysklad", "wazzup", "binotel", "telephony", "web", "support"] as const;
export type ReviewService = (typeof REVIEW_SERVICES)[number];
