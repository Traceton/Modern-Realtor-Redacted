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

  const res = await checkPermissions("buyerInfo", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const buyerInfoId = Number(params.buyerInfoId);

  // get the seller user here also?
  try {
    const buyerInfo = await prisma.buyerInfo.findUnique({
      where: {
        id: buyerInfoId,
      },
      include: {
        user: true,
        destinationCity: true,
        destinationState: true,
      },
    });

    if (!buyerInfo) {
      return NextResponse.json({
        message_type: "warning",
        message: "buyerInfo not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "buyerInfo found",
      buyerInfo: buyerInfo,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "error finding buyerInfo",
      error: error,
    });
  }
}

export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("buyerInfo", "write");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const buyerInfoId = Number(params.buyerInfoId);
  // request.json() only returns the request body
  const req = await request.json();

  try {
    const buyerInfo = await prisma.buyerInfo.update({
      where: { id: buyerInfoId },
      data: {
        userId: Number(req.userId),
        timeline: req.timeline,
        stateId: Number(req.destinationState),
        cityId: Number(req.destinationCity),
        destinationCityAsWrittenByUser: req.destinationCityAsWrittenByUser,
        preApproved: req.preApproved,
        budget: req.budget,
        investor: req.investor,
        sellingStatus: req.sellingStatus,
        homeDiscoveryExpectations: req.homeDiscoveryExpectations,
        bedroomsWanted: req.bedroomsWanted,
        bathroomsWanted: req.bathroomsWanted,
        hoaWanted: req.hoaWanted,
        squareFeetWanted: req.squareFeetWanted,
        specialRequirements: req.specialRequirements,
      },
      include: {
        destinationState: true,
        destinationCity: true,
      },
    });

    if (!buyerInfo) {
      return NextResponse.json({
        message_type: "warning",
        message: "buyerInfo not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "buyerInfo updated",
      buyerInfo: buyerInfo,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "buyerInfo not updated",
      error: error,
    });
  }
}

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("buyerInfo", "delete");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const buyerInfoId = Number(params.buyerInfoId);
  try {
    const buyerInfo = await prisma.buyerInfo.delete({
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

    return NextResponse.json({
      message_type: "success",
      message: "buyerInfo deleted",
      buyerInfo: buyerInfo,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "buyerInfo not deleted",
      error: error,
    });
  }
}
