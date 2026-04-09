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
    const basicOffers = await prisma.basicOffer.findMany({
      orderBy: {
        id: "asc",
      },
    });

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

  // Validate required fields
  if (!req.sellerId) {
    return NextResponse.json({
      message_type: "error",
      message: "sellerId is required",
      requestBody: req,
    });
  }

  if (!req.agentId) {
    return NextResponse.json({
      message_type: "error",
      message: "agentId is required",
      requestBody: req,
    });
  }

  if (!req.addressId) {
    return NextResponse.json({
      message_type: "error",
      message: "addressId is required",
      requestBody: req,
    });
  }

  const addressId = Number(req.addressId);
  const commissionOfferPercentage = Number(req.commissionOfferPercentage);
  const agentId = Number(req.agentId);
  const sellerId = Number(req.sellerId);

  // Validate that numbers are valid
  if (isNaN(addressId) || addressId <= 0) {
    return NextResponse.json({
      message_type: "error",
      message: "Invalid addressId",
    });
  }

  if (isNaN(agentId) || agentId <= 0) {
    return NextResponse.json({
      message_type: "error",
      message: "Invalid agentId",
    });
  }

  if (isNaN(sellerId) || sellerId <= 0) {
    return NextResponse.json({
      message_type: "error",
      message: "Invalid sellerId",
    });
  }

  // let connectId = session.user.id;
  // if (req.createdBy === "agent") {
  //   let connectId = session.user.id;
  // } else if (req.createdBy === "seller") {
  //   connectId = Number(req.agentId);
  // } else if (req.createdBy === "buyer") {
  //   connectId = Number(req.agentId);
  // }

  try {
    const basicOffer = await prisma.basicOffer.create({
      data: {
        message: req.message,
        commissionOfferPercentage: commissionOfferPercentage,
        listingAgreementDocumentLink: req.listingAgreementDocumentLink,
        sellerId: sellerId,
        createdBy: req.createdBy,
        buyOrSell: BUY_OR_SELL.SELL,
        agent: {
          connect: {
            id: agentId,
          },
        },
        address: {
          connect: {
            id: addressId,
          },
        },
      },
    });

    const seller = await prisma.user.findUnique({
      where: {
        id: sellerId,
      },
      include: { notificationSettings: true },
    });

    if (!seller) {
      return NextResponse.json({
        message_type: "warning",
        message: "seller not found",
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

    const address = await prisma.address.findUnique({
      where: {
        id: addressId,
      },
      include: { city: true, state: true },
    });

    if (!address) {
      return NextResponse.json({
        message_type: "warning",
        message: "address not found",
      });
    }

    if (req.createdBy != "agent" && realtor.notificationSettings.email) {
      await sendNewOfferEmailToRealtor(
        realtor,
        null,
        address,
        req,
        commissionOfferPercentage,
        null,
        `${process.env.NEXT_PUBLIC_BASE_URL}protected/addressDetails/${addressId}`
      );
    }

    // offer created by agent -> email clients
    if (req.createdBy == "agent" && seller.notificationSettings.email) {
      await sendNewOfferEmailToClients(
        seller,
        null,
        address,
        req,
        commissionOfferPercentage,
        null,
        `${process.env.NEXT_PUBLIC_BASE_URL}protected/agentProfile/${agentId}`
      );
    }

    await sendOfferToAdmin(
      null,
      address,
      req,
      commissionOfferPercentage,
      null,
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
