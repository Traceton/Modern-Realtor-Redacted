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

    const buyerInfo = await prisma.buyerInfo.create({
      data: {
        userId: userId,
        timeline: req.timeline,
        stateId: Number(req.destinationState),
        cityId: Number(req.destinationCity),
        destinationCityAsWrittenByUser: req.destinationCityAsWrittenByUser,
        preApproved: req.preApproved,
        budget: req.budget,
        investor: req.investor,
        sellingStatus: req.sellingStatus,
        homeDiscoveryExpectations: req.homeDiscoveryExpectations,
        bedroomsWanted: req.bedroomsWanted,
        bathroomsWanted: req.bathroomsWanted,
        hoaWanted: req.hoaWanted,
        squareFeetWanted: req.squareFeetWanted,
        specialRequirements: req.specialRequirements,
      },
    });

    if (!buyerInfo) {
      return NextResponse.json({
        message_type: "warning",
        message: "buyerInfo not created",
      });
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { finishedBuyerOnboarding: true },
    });

    if (!updatedUser) {
      return NextResponse.json({
        message_type: "warning",
        message: "user not updated",
      });
    }

    const realtors = await prisma.user.findMany({
      where: {
        role: {
          id: 3,
        },
        stripeSubscriptionStatus: "active",
        agentInfo: {
          serviceCityId: Number(req.destinationCity),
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
          buyerInfo,
          null,
          `${process.env.NEXT_PUBLIC_BASE_URL}protected/agent/buyers/buyerInfo/${buyerInfo.id}`
        );
      }
    });

    return NextResponse.json({
      message_type: "success",
      message: "buyerInfo created ",
      buyerInfo: buyerInfo,
    });
  } catch (error) {
    console.log(JSON.stringify(error));
    return NextResponse.json({
      message_type: "warning",
      message: "buyerInfo not created ",
      error: error,
    });
  }
}
