import { prisma } from "@/utils/prismaInstance";
import { NextResponse } from "next/server";

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request) {
  const rawBody = await request.text();
  const signiture = request.headers.get("Stripe-Signature");
  let event;

  try {
    event = stripe.webhooks.constructEvent(rawBody, signiture, endpointSecret);
  } catch (err) {
    console.log(err);
    console.log(`⚠️  Webhook signature verification failed.`);
    console.log(`⚠️  Check the env file and enter the correct webhook secret.`);
    return NextResponse.error(err);
  }

  // Extract the object from the event.
  const dataObject = await event.data.object;

  switch (event.type) {
    case "invoice.paid": {
      const customer = await stripe.customers.retrieve(dataObject.customer);
      const subscription = await stripe.subscriptions.retrieve(
        dataObject.subscription
      );

      // console.log(customer);
      const customerId = await customer.id;

      if (subscription.status == `active`) {
        let agent = await prisma.user.update({
          where: {
            stripeCustomerId: customerId,
          },
          data: {
            stripeSubscriptionStatus: subscription.status,
          },
        });

        if (!agent) {
          return NextResponse.json({
            message_type: "error",
            message: "agent not updated",
          });
        }
        return NextResponse.json({
          agent: agent,
        });
      } else {
        return NextResponse.json({
          message_type: "error",
          message: "subscription not active",
        });
      }

      // Used to provision services after the trial has ended.
      // The status of the invoice will show up as paid. Store the status in your
      // database to reference when a user accesses your service to avoid hitting rate limits.
      break;
    }

    case "invoice.payment_failed":
      {
        if (subscription.status !== `active`) {
          let agent = await prisma.user.update({
            where: {
              stripeCustomerId: customerId,
            },
            data: {
              stripeSubscriptionStatus: subscription.status,
            },
          });

          if (!agent) {
            return NextResponse.json({
              message_type: "error",
              message: "agent not updated",
            });
          }
          return NextResponse.json({
            agent: agent,
          });
        } else {
          return NextResponse.json({
            message_type: "error",
            message: "subscription is still active",
          });
        }
      }
      // If the payment fails or the customer does not have a valid payment method,
      //  an invoice.payment_failed event is sent, the subscription becomes past_due.
      // Use this webhook to notify your user that their payment has
      // failed and to retrieve new card details.
      break;
    case "customer.subscription.updated": {
      const customer = await stripe.customers.retrieve(
        event.data.object.customer
      );
      // this is where im getting the error
      const subscription = await stripe.subscriptions.retrieve(
        event.data.object.id
      );

      // console.log(customer);
      const customerId = await customer.id;

      if (subscription.status == `active`) {
        let agent = await prisma.user.update({
          where: {
            stripeCustomerId: customerId,
          },
          data: {
            stripeSubscriptionStatus: subscription.status,
          },
        });

        if (!agent) {
          return NextResponse.json({
            message_type: "error",
            message: "agent not updated",
          });
        }
        return NextResponse.json({
          agent: agent,
        });
      } else {
        return NextResponse.json({
          message_type: "error",
          message: "subscription not active",
        });
      }

      // Used to provision services after the trial has ended.
      // The status of the invoice will show up as paid. Store the status in your
      // database to reference when a user accesses your service to avoid hitting rate limits.
      break;
    }
    case "customer.subscription.deleted": {
      const customer = await stripe.customers.retrieve(
        event.data.object.customer
      );
      // this is where im getting the error
      const subscription = await stripe.subscriptions.retrieve(
        event.data.object.id
      );

      // console.log(customer);
      const customerId = await customer.id;

      if (event.request != null) {
        if (subscription.status !== `active`) {
          let agent = await prisma.user.update({
            where: {
              stripeCustomerId: customerId,
            },
            data: {
              stripeSubscriptionStatus: subscription.status,
            },
          });

          if (!agent) {
            return NextResponse.json({
              message_type: "error",
              message: "agent not updated",
            });
          }
          return NextResponse.json({
            agent: agent,
          });
        } else {
          return NextResponse.json({
            message_type: "error",
            message: "subscription is still active",
          });
        }
      } else {
        // handle subscription canceled automatically based
        // upon your subscription settings.
        if (subscription.status !== `active`) {
          let agent = await prisma.user.update({
            where: {
              stripeCustomerId: customerId,
            },
            data: {
              stripeSubscriptionStatus: subscription.status,
            },
          });

          if (!agent) {
            return NextResponse.json({
              message_type: "error",
              message: "agent not updated",
            });
          }
          return NextResponse.json({
            agent: agent,
          });
        } else {
          return NextResponse.json({
            message_type: "error",
            message: "subscription is still active",
          });
        }
      }
      break;
    }
    default:
      return NextResponse.json({
        message: "event not handled",
      });
  }
  // return NextResponse.json({
  //   message: "event  handled",
  // });
}
