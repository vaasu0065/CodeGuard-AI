import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_mock_key", {
  apiVersion: "2025-01-27.acacia" as any,
  typescript: true,
});

export const PLANS = {
  FREE: { name: "Free", priceId: "", reviews: 20 },
  PRO: { name: "Pro", priceId: process.env.STRIPE_PRO_PRICE_ID || "price_pro_mock", reviews: Infinity },
  TEAM: { name: "Team", priceId: process.env.STRIPE_TEAM_PRICE_ID || "price_team_mock", reviews: Infinity },
};
