import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { BASIC_OFFER_STATUSES } from "@/app/enums/basicOfferStatusEnum";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import { prisma } from "@/utils/prismaInstance";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }
  // this should only return basicOffers that match the buyer/sellers address.
  const res = await checkPermissions("basicOffer", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const agentId = Number(params.agentId);

  try {
    // in theory this will never return multiple, but for our filtering we needed this here
    const basicOffer = await prisma.basicOffer.findMany({
      where: {
        agentId: agentId,
        status: BASIC_OFFER_STATUSES.ACCEPTED,
      },
      include: {
        agent: true,
        address: {
          include: {
            city: {
              include: {
                state: true,
              },
            },
            user: true,
          },
        },
        buyerInfo: {
          include: {
            destinationCity: {
              include: {
                state: true,
              },
            },
            user: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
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
      basicOffers: basicOffer,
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
