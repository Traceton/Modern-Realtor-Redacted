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
  // create the permission for this and enter in seeder -> agent:main,agent:read
  const res = await checkPermissions("address", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }
  //   take out whitespace and ignore comma
  const cityId = Number(params.cityId);
  //   technically should only return info if they are a agent, though right now only agents have service CITIES
  try {
    const addresses = await prisma.address.findMany({
      where: {
        cityId: cityId,
        NOT: { acceptedOffer: true },
      },
      include: {
        user: {
          omit: {
            email: true,
            phoneNumber: true,
          },
        },
        basicOffer: {
          omit: {
            commissionOfferPercentage: true,
            commissionOfferFlatFee: true,
            message: true,
            listingAgreementDocumentLink: true,
            buyerAgreementDocumentLink: true,
          },
        },
        city: true,
        state: true,
      },
    });

    if (!addresses) {
      return NextResponse.json({
        message_type: "warning",
        message: "addresses not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "addresses found",
      addresses: addresses,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "addresses not found",
      error: error,
    });
  }
}
