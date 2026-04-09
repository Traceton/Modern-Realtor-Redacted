"use client";

export default function PaymentLinkCard() {
  const buyButtonId =
    process.env.NEXT_PUBLIC_STRIPE_BUY_BUTTON_ID || "buy_btn_demo";
  const publishableKey =
    process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY || "your_stripe_publishable_key";

  return (
    <>
      <script async src="https://js.stripe.com/v3/buy-button.js" />
      <stripe-buy-button
        buy-button-id={buyButtonId}
        publishable-key={publishableKey}
      />
    </>
  );
}
