import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { db } from "@/lib/db";
import Stripe from "stripe";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature || "",
      process.env.STRIPE_WEBHOOK_SECRET || "whsec_mock_secret"
    );
  } catch (error: any) {
    console.error(`Stripe webhook verification failed: ${error.message}`);
    return NextResponse.json({ error: "Invalid Stripe signature" }, { status: 400 });
  }

  const session = event.data.object as Stripe.Checkout.Session | Stripe.Subscription;

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const checkoutSession = session as Stripe.Checkout.Session;
        const userId = checkoutSession.metadata?.userId;
        const subscriptionId = checkoutSession.subscription as string;

        if (userId && subscriptionId) {
          const sub = await stripe.subscriptions.retrieve(subscriptionId);
          const periodEnd = (sub as any).current_period_end ? new Date((sub as any).current_period_end * 1000) : new Date(Date.now() + 30 * 86400000);
          await db.subscription.upsert({
            where: { userId },
            update: {
              stripeSubscriptionId: sub.id,
              stripeCustomerId: sub.customer as string,
              stripePriceId: sub.items.data[0].price.id,
              status: "ACTIVE",
              currentPeriodEnd: periodEnd,
            },
            create: {
              userId,
              stripeCustomerId: sub.customer as string,
              stripeSubscriptionId: sub.id,
              stripePriceId: sub.items.data[0].price.id,
              plan: sub.items.data[0].price.id === process.env.STRIPE_TEAM_PRICE_ID ? "TEAM" : "PRO",
              status: "ACTIVE",
              currentPeriodEnd: periodEnd,
            },
          });

          await db.user.update({
            where: { id: userId },
            data: { subscriptionPlan: sub.items.data[0].price.id === process.env.STRIPE_TEAM_PRICE_ID ? "TEAM" : "PRO" },
          });
        }
        break;
      }
      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        const subscription = session as Stripe.Subscription;
        const dbSub = await db.subscription.findUnique({
          where: { stripeSubscriptionId: subscription.id },
        });

        if (dbSub) {
          const isActive = subscription.status === "active" || subscription.status === "trialing";
          const periodEnd = (subscription as any).current_period_end ? new Date((subscription as any).current_period_end * 1000) : new Date(Date.now() + 30 * 86400000);
          await db.subscription.update({
            where: { id: dbSub.id },
            data: {
              status: subscription.status.toUpperCase() as any,
              currentPeriodEnd: periodEnd,
              cancelAtPeriodEnd: subscription.cancel_at_period_end,
            },
          });

          await db.user.update({
            where: { id: dbSub.userId },
            data: { subscriptionPlan: isActive ? dbSub.plan : "FREE" },
          });
        }
        break;
      }
    }
    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error("Stripe webhook database sync error:", error);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
