export const SUBSCRIPTION_PLAN_IDS = ['six_months', 'yearly'] as const
export type SubscriptionPlanId = (typeof SUBSCRIPTION_PLAN_IDS)[number]

export const SUBSCRIPTION_PLANS: Record<SubscriptionPlanId, { label: string; price: number; months: number }> = {
    six_months: { label: '6 months', price: 129, months: 6 },
    yearly: { label: '1 year', price: 199, months: 12 },
}