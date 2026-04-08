import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripeSecret = process.env.STRIPE_SECRET_KEY;
const stripe =
  stripeSecret &&
  new Stripe(stripeSecret, {
    apiVersion: "2024-08-01",
  });

type CheckoutRequest = {
  productId: string;
  name: string;
  price: number;
};

export async function POST(request: NextRequest) {
  const body: CheckoutRequest = await request.json();

  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe secret key is not configured" },
      { status: 500 }
    );
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: body.name,
          },
          unit_amount: Math.round(body.price * 100),
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${request.headers.get("origin")}/?success=true`,
    cancel_url: `${request.headers.get("origin")}/?canceled=true`,
  });

  return NextResponse.json({ url: session.url });
}
