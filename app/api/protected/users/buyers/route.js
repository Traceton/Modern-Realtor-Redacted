import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { NextResponse } from "next/server";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import { prisma } from "@/utils/prismaInstance";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("user", "main");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  if (session.user.roleId !== 3) {
    return NextResponse.json({
      message_type: "warning",
      message: "user not allowed to view",
    });
  }

  // this should only return users where the buyerInfo city is equal to the agents service city
  try {
    const sessionAgentInfo = await prisma.agentInfo.findUnique({
      where: {
        userId: session.user.id,
      },
    });

    if (!sessionAgentInfo) {
      return NextResponse.json({
        message_type: "warning",
        message: "Agent info not found",
      });
    }
    const agentInfos = await prisma.agentInfo.count({
      where: {
        serviceCityId: sessionAgentInfo.serviceCityId,
      },
    });

    if (!agentInfos) {
      return NextResponse.json({
        message_type: "warning",
        message: "numberOfLocalAgents not found",
      });
    }

    const users = await prisma.user.findMany({
      where: {
        buyerInfo: {
          is: {
            cityId: sessionAgentInfo.serviceCityId,
            NOT: { acceptedOffer: true },
          },
        },
      },
      include: {
        buyerInfo: {
          include: {
            basicOffer: true,
            destinationCity: true,
            destinationState: true,
          },
        },
        basicOffer: true,
      },
      omit: {
        email: true,
        phoneNumber: true,
      },
    });

    if (!users) {
      return NextResponse.json({
        message_type: "warning",
        message: "users not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "users found",
      users: users,
      numberOfLocalAgents: agentInfos,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "users not found",
      error: error,
    });
  }
}

// export async function POST(request) {
//   const session = await getServerSession(authOptions);
//   if (!session) {
//     redirect("/api/auth/signin");
//   }

//   const res = await checkPermissions("user", "create");
//   if (res.is_allowed === false || !res.is_allowed) {
//     return NextResponse.json(res);
//   }

//   try {
//     const user = await prisma.user.create({
//       data: request.body,
//     });

//     return NextResponse.json({
//       message_type: "success",
//       message: "user created",
//       user: user,
//     });
//   } catch (error) {
//     return NextResponse.json({
//       message_type: "warning",
//       message: "user not created",
//       error: error,
//     });
//   }
// }
