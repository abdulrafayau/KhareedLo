import { type MightNotExist } from "@/checkout/lib/global-types";
import { localeConfig } from "@/config/locale";

export type Money = {
	currency: string;
	amount: number;
} | null;

/**
 * Format money using Intl.NumberFormat with proper currency symbol.
 * Returns empty string for null/undefined input.
 */
const USD_TO_PKR_RATE = 280;

export const getFormattedMoney = <TMoney extends Money>(money: MightNotExist<TMoney>, negative = false) => {
	if (!money) {
		return "";
	}

	const { amount } = money;
	const pkrAmount = Math.round(amount * USD_TO_PKR_RATE);

	return new Intl.NumberFormat("en-PK", {
		style: "currency",
		currency: "PKR",
		maximumFractionDigits: 0,
	}).format(negative ? -pkrAmount : pkrAmount);
};

/**
 * Format shipping price - returns "Free" for zero amount.
 */
export const formatShippingPrice = <TMoney extends Money>(money: MightNotExist<TMoney>): string => {
	if (!money) {
		return "—";
	}
	if (money.amount === 0) {
		return "Free";
	}
	return getFormattedMoney(money);
};

/**
 * Format money with fallback for display (returns "—" for null/undefined).
 */
export const formatMoneyWithFallback = <TMoney extends Money>(money: MightNotExist<TMoney>): string => {
	if (!money) {
		return "—";
	}
	return getFormattedMoney(money);
};
