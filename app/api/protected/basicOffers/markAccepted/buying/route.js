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
  const buyerInfoId = Number(req.buyerInfoId);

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

    const buyerInfo = await prisma.buyerInfo.update({
      where: { id: buyerInfoId, NOT: { acceptedOffer: true } },
      data: {
        acceptedOffer: true,
        acceptedOfferId: basicOfferId,
      },
    });

    if (!buyerInfo) {
      return NextResponse.json({
        message_type: "warning",
        message: "buyerInfo not found",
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
        buyerInfo,
        null,
        basicOffer,
        `${process.env.NEXT_PUBLIC_BASE_URL}protected/agent/buyers/buyerInfo/${buyerInfoId}`
      );
    }

    let email = await sendAcceptedOfferToAdmin(
      realtor,
      buyerInfo,
      null,
      basicOffer
    );
    console.log(`Accepted offer email sent to admin: ${email}`);

    return NextResponse.json({
      message_type: "success",
      message: "basicOffer updated",
      basicOffer: basicOffer,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({
      message_type: "warning",
      message: "basicOffer not updated",
      error: error,
    });
  }
}
