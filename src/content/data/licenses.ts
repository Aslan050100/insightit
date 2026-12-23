import source from "@/content/pricing.json";
import type { Localized } from "@/lib/i18n";

/** Цены и акции лежат в src/content/pricing.json — здесь только типы. */
export interface Bitrix24Tier {
  id: string;
  name: Localized;
  users: number;
  storageTb: number;
  /** ₸ в месяц при помесячной оплате. */
  monthly: number;
  /** ₸ в месяц при оплате за год без акции. */
  yearlyPerMonth: number;
  /** ₸ в месяц при оплате за год по акции. */
  yearlyPromoPerMonth: number;
}

export interface AmoTier {
  id: string;
  name: Localized;
  /** ₸ за пользователя в месяц; null — цена ещё не заполнена. */
  pricePerUserMonth: number | null;
}

interface LicensePricing {
  bitrix24: {
    promo: { endsAt: string; discountPercent: number };
    defaultTier: string;
    tiers: Bitrix24Tier[];
  };
  amocrm: {
    promo: { endsAt: string; upgradeFrom: string; upgradeTo: string; upgradeMinMonths: number };
    defaultTier: string;
    defaultUsers: number;
    defaultMonths: number;
    /** months — название срока, payMonths — оплачиваются, totalMonths — доступ с подарком. */
    terms: { months: number; payMonths: number; totalMonths: number }[];
    tiers: AmoTier[];
  };
}

export const licensePricing: LicensePricing = source;
