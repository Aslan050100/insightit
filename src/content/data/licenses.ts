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

export interface MoyskladTier {
  id: string;
  name: Localized;
  /** ₸ в месяц; null — тариф продаётся только на год. */
  monthly: number | null;
  /** ₸ в месяц при оплате за год без акции; null — вендор цену не публикует. */
  yearlyPerMonth: number | null;
  yearlyPromoPerMonth: number;
  /** Входит в тариф. */
  employees: number;
  points: number;
  online: number;
  /** Можно ли докупать сотрудников, точки и каналы. */
  extendable: boolean;
}

export interface WazzupChannel {
  id: string;
  name: string;
  tiers: { name: string; monthly: number; dialogs: number | null; writeFirst: boolean }[];
}

export interface Bitrix24BoxTier {
  id: string;
  name: Localized;
  users: number;
  /** ₸ за лицензию на год; null — «Цена по запросу». */
  price: number | null;
  promoPrice: number | null;
}

interface LicensePricing {
  bitrix24: {
    promo: { endsAt: string; discountPercent: number };
    defaultTier: string;
    tiers: Bitrix24Tier[];
  };
  bitrix24box: {
    promo: { endsAt: string; discountPercent: number };
    defaultTier: string;
    /** Продление со 2-го года, процент от обычной цены. */
    renewalPercent: number;
    tiers: Bitrix24BoxTier[];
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
  moysklad: {
    promo: { endsAt: string; discountPercent: number };
    defaultTier: string;
    /** ₸ в месяц за каждого сотрудника, точку продаж или канал сверх тарифа. */
    option: number;
    tiers: MoyskladTier[];
  };
  wazzup: {
    terms: { months: number; discountPercent: number }[];
    channels: WazzupChannel[];
  };
  binotel: {
    tiers: {
      name: string;
      monthly: number;
      lines: number;
      numbers: number;
      extraLine: number;
      extraNumber: number;
    }[];
  };
}

export const licensePricing: LicensePricing = source;
