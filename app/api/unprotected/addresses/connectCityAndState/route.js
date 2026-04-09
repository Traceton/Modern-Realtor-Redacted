import { sendNewClientAlertToRealtors } from "@/app/helpers/sendNewClientAlertToRealtors";
import { prisma } from "@/utils/prismaInstance";
import { NextResponse } from "next/server";

export async function POST(request) {
  const req = await request.json();
  let userId = Number(req.userId);

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json({
        message_type: "warning",
        message: "user not found",
      });
    }

    const address = await prisma.address.create({
      data: {
        userId: userId,
        timeline: req.timeline,
        street: req.street,
        cityAsWrittenByUser: req.cityAsWrittenByUser,
        cityId: Number(req.cityId),
        stateId: Number(req.stateId),
        zip: req.zip,
      },
      include: { city: true, state: true },
    });

    if (!address) {
      return NextResponse.json({
        message_type: "warning",
        message: "address not created",
      });
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { finishedSellerOnboarding: true },
    });

    if (!updatedUser) {
      return NextResponse.json({
        message_type: "warning",
        message: "user not found",
      });
    }

    const realtors = await prisma.user.findMany({
      where: {
        role: {
          id: 3,
        },
        stripeSubscriptionStatus: "active",
        agentInfo: {
          serviceCityId: Number(req.cityId),
        },
      },
      include: { notificationSettings: true },
    });

    if (!realtors) {
      return NextResponse.json({
        message_type: "warning",
        message: "realtors not found",
      });
    }

    realtors.map(async (realtor) => {
      if (realtor.notificationSettings.email) {
        await sendNewClientAlertToRealtors(
          realtor,
          null,
          address,
          `${process.env.NEXT_PUBLIC_BASE_URL}protected/addressDetails/${address.id}`
        );
      }
    });

    return NextResponse.json({
      message_type: "success",
      message: "address created",
      address: address,
    });
  } catch (error) {
    console.log(JSON.stringify(error));
    return NextResponse.json({
      message_type: "warning",
      message: "address not created",
      error: error,
    });
  }
}
