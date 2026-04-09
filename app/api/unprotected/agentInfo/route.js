import { prisma } from "@/utils/prismaInstance";
import { NextResponse } from "next/server";

export async function POST(request) {
  const req = await request.json();

  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(req.userId) },
    });

    if (!user) {
      return NextResponse.json({
        message_type: "warning",
        message: "user not found",
      });
    }

    const agentInfo = await prisma.agentInfo.create({
      data: {
        userId: Number(req.userId),
        stripeCustomerId: req.stripeCustomerId,
        serviceCityId: Number(req.serviceCityId),
        defaultSellerCommission: Number(req.defaultSellerCommission),
        defaultBuyerCommission: Number(req.defaultBuyerCommission),
        licenseUrl: req.licenseUrl,
        licenseNumber: req.licenseNumber,
        bio: req.bio,
      },
    });

    // if (!agentInfo) {
    //   return NextResponse.json({
    //     message_type: "warning",
    //     message: "agentInfo not created ",
    //   });
    // }

    // const updatedUser = await prisma.user.update({
    //   where: { id: Number(req.userId) },
    //   data: { stripeSubscriptionStatus: "active" },
    // });

    return NextResponse.json({
      message_type: "success",
      message: "agentInfo created ",
      agentInfo: agentInfo,
    });
  } catch (error) {
    console.log(JSON.stringify(error));
    return NextResponse.json({
      message_type: "warning",
      message: "agentInfo not created ",
      error: error,
    });
  }
}
