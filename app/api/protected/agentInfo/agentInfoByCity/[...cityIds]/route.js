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

  let cityIdsArray = params.cityIds.map(Number);

  try {
    // AgentInfo.serviceCity
    const agentInfos = await prisma.agentInfo.findMany({
      where: {
        serviceCityId: { in: cityIdsArray },
        user: {
          stripeSubscriptionStatus: "active",
        },
      },
      include: {
        Reviews: true,
        user: {
          omit: {
            stripeCustomerId: true,
          },
        },
        serviceCity: {
          include: {
            state: true,
          },
        },
      },
      orderBy: {
        serviceCityId: "asc",
      },
    });

    if (!agentInfos) {
      return NextResponse.json({
        message_type: "warning",
        message: "agentInfos not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "agentInfos found",
      agentInfos: agentInfos,
      agentInfoCount: agentInfos.length,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "agentInfos not found",
      error: error,
    });
  }
}
