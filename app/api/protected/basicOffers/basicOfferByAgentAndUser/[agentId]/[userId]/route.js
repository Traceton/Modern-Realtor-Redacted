import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import { prisma } from "@/utils/prismaInstance";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("basicOffer", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const agentId = Number(params.agentId);
  // buyer or seller or both
  const userId = Number(params.userId);

  try {
    const basicOffer = await prisma.basicOffer.findMany({
      where: {
        OR: [
          {
            agentId: agentId,
            buyerInfo: {
              userId: userId,
            },
          },
          {
            agentId: agentId,
            address: {
              userId: userId,
            },
          },
        ],
      },
      include: {
        address: true,
        buyerInfo: {
          include: {
            destinationCity: true,
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    if (!basicOffer) {
      return NextResponse.json({
        message_type: "warning",
        message: "basicOffer not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "basicOffer found",
      basicOffer: basicOffer,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "basicOffer not found",
      error: error,
    });
  }
}
