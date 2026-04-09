import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import { prisma } from "@/utils/prismaInstance";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }
  // create the permission for this and enter in seeder -> agent:main,agent:read -> this randomly stopped working
  const res = await checkPermissions("agentInfo", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }
  //   take out whitespace and ignore comma
  const agentId = Number(params.agentId);

  try {
    // AgentInfo.serviceCity
    const agentInfo = await prisma.agentInfo.findUnique({
      where: {
        userId: agentId,
      },
      include: {
        serviceCity: { include: { state: true } },
      },
    });

    if (!agentInfo) {
      return NextResponse.json({
        message_type: "warning",
        message: "agentInfo not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "agentInfo found",
      agentInfo: agentInfo,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "agentInfo not found",
      error: error,
    });
  }
}

export async function PATCH(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }
  // create the permission for this and enter in seeder -> agent:main,agent:read -> this randomly stopped working
  const res = await checkPermissions("agentInfo", "write");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const req = await request.json();

  try {
    const agentInfo = await prisma.agentInfo.update({
      where: {
        userId: req.userId,
      },
      data: {
        stripeCustomerId: req.stripeCustomerId,
        serviceCityId: Number(req.serviceCityId),
        defaultSellerCommission: Number(req.defaultSellerCommission),
        minimumListingAgentCommission: Number(
          req.minimumListingAgentCommission
        ),
        defaultBuyerCommission: Number(req.defaultBuyerCommission),
        websiteUrl: req.websiteUrl,
        licenseNumber: req.licenseNumber,
        brokerageName: req.brokerageName,
        bio: req.bio,
        facebookUrl: req.facebookUrl,
        instagramUrl: req.instagramUrl,
        linkedinUrl: req.linkedinUrl,
        twitterUrl: req.twitterUrl,
        youtubeUrl: req.youtubeUrl,
        tiktokUrl: req.tiktokUrl,
        defaultBuyerCommissionFlatFee: Number(
          req.defaultBuyerCommissionFlatFee
        ),
      },
    });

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
