import { prisma } from "@/utils/prismaInstance";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { NextResponse } from "next/server";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import { BUY_OR_SELL } from "@/app/enums/buyOrSellEnum";
import { sendNewOfferEmailToRealtor } from "@/app/helpers/sendNewOfferEmailToRealtor";
import { sendOfferToAdmin } from "@/app/helpers/sendOfferToAdmin";
import { sendNewOfferEmailToClients } from "@/app/helpers/sendNewOfferEmailToClients";

// UPDATE FOR BASIC OFFERS

export async function GET(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("basicOffer", "main");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  try {
    const basicOffers = await prisma.basicOffer.findMany();

    if (!basicOffers) {
      return NextResponse.json({
        message_type: "warning",
        message: "basicOffers not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "basicOffers found",
      basicOffers: basicOffers,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "basicOffers not found",
      error: error,
    });
  }
}

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("basicOffer", "create");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const req = await request.json();

  const buyerInfoId = Number(req.buyerInfoId);
  const agentId = Number(req.agentId);
  const buyerId = Number(req.buyerId);
  const commissionOfferPercentage = Number(req.commissionOfferPercentage);
  const commissionOfferFlatFee = Number(req.commissionOfferFlatFee);

  try {
    const basicOffer = await prisma.basicOffer.create({
      data: {
        message: req.message,
        commissionOfferPercentage: commissionOfferPercentage,
        commissionOfferFlatFee: commissionOfferFlatFee,
        buyerAgreementDocumentLink: req.buyerAgreementDocumentLink,
        buyOrSell: BUY_OR_SELL.BUY,
        buyerId: buyerId,
        createdBy: req.createdBy,
        agent: {
          connect: {
            id: agentId,
          },
        },
        buyerInfo: {
          connect: {
            id: buyerInfoId,
          },
        },
      },
    });

    const buyer = await prisma.user.findUnique({
      where: {
        id: req.buyerId,
      },
      include: { notificationSettings: true },
    });

    if (!buyer) {
      return NextResponse.json({
        message_type: "warning",
        message: "buyer not found",
      });
    }

    const realtor = await prisma.user.findUnique({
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

    const buyerInfo = await prisma.buyerInfo.findUnique({
      where: {
        id: buyerInfoId,
      },
    });

    if (!buyerInfo) {
      return NextResponse.json({
        message_type: "warning",
        message: "buyerInfo not found",
      });
    }

    if (req.createdBy != "agent" && realtor.notificationSettings.email) {
      await sendNewOfferEmailToRealtor(
        realtor,
        buyerInfo,
        null,
        req,
        commissionOfferPercentage,
        commissionOfferFlatFee,
        `${process.env.NEXT_PUBLIC_BASE_URL}protected/agent/buyers/buyerInfo/${buyerInfoId}`
      );
    }

    // offer created by agent -> email clients
    if (req.createdBy == "agent" && buyer.notificationSettings.email) {
      await sendNewOfferEmailToClients(
        buyer,
        buyerInfo,
        null,
        req,
        commissionOfferPercentage,
        commissionOfferFlatFee,
        `${process.env.NEXT_PUBLIC_BASE_URL}protected/agentProfile/${agentId}`
      );
    }

    await sendOfferToAdmin(
      buyerInfo,
      null,
      req,
      commissionOfferPercentage,
      commissionOfferFlatFee,
      agentId,
      basicOffer
    );

    return NextResponse.json({
      message_type: "success",
      message: "basicOffer created",
      basicOffer: basicOffer,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "basicOffer not created",
      error: error,
    });
  }
}
