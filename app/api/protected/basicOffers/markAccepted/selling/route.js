import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { BASIC_OFFER_STATUSES } from "@/app/enums/basicOfferStatusEnum";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import { sendAcceptedOfferToAdmin } from "@/app/helpers/sendAcceptedOfferToAdmin";
import { sendAcceptedOfferToRealtor } from "@/app/helpers/sendAcceptedOfferToRealtor";
import { prisma } from "@/utils/prismaInstance";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("basicOffer", "write");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const req = await request.json();

  // eventually use agentId for notifications possibly?
  const agentId = Number(req.agentId);
  const basicOfferId = Number(req.basicOfferId);
  const addressId = Number(req.addressId);

  try {
    const basicOffer = await prisma.basicOffer.update({
      where: {
        id: basicOfferId,
        NOT: { status: BASIC_OFFER_STATUSES.ACCEPTED },
      },
      data: {
        status: BASIC_OFFER_STATUSES.ACCEPTED,
      },
    });

    if (!basicOffer) {
      return NextResponse.json({
        message_type: "warning",
        message: "basicOffer not found",
      });
    }

    const address = await prisma.address.update({
      where: { id: addressId, NOT: { acceptedOffer: true } },
      data: {
        acceptedOffer: true,
        acceptedOfferId: basicOfferId,
      },
      include: { city: true, state: true },
    });

    if (!address) {
      return NextResponse.json({
        message_type: "warning",
        message: "address not found",
      });
    }

    const realtor = await prisma.user.findFirst({
      where: {
        id: agentId,
      },
      include: { notificationSettings: true },
    });

    if (!realtor) {
      return NextResponse.json({
        message_type: "warning",
        message: "realtor not found",
      });
    }

    if (realtor.notificationSettings.email) {
      await sendAcceptedOfferToRealtor(
        realtor,
        null,
        address,
        basicOffer,
        `${process.env.NEXT_PUBLIC_BASE_URL}protected/addressDetails/${addressId}`
      );
    }

    await sendAcceptedOfferToAdmin(realtor, null, address, basicOffer);

    return NextResponse.json({
      message_type: "success",
      message: "basicOffer updated",
      basicOffer: basicOffer,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "basicOffer not updated",
      error: error,
    });
  }
}
