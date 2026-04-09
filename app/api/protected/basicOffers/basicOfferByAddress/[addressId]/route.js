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
  // this should only return basicOffers that match the buyer/sellers address.
  const res = await checkPermissions("basicOffer", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const addressId = Number(params.addressId);

  try {
    // in theory this will never return multiple, but for our filtering we needed this here
    const basicOffer = await prisma.basicOffer.findMany({
      where: {
        addressId: addressId,
      },
      include: {
        address: {
          include: {
            user: true,
          },
        },
        agent: {
          omit: {
            stripeCustomerId: true,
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
