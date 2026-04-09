import { prisma } from "@/utils/prismaInstance";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const stateId = Number(params.stateId);

  try {
    const lenders = await prisma.sponsoredLender.findMany({
      where: {
        stateId: stateId,
        live: true,
      },
    });

    if (!lenders) {
      return NextResponse.json({
        message_type: "warning",
        message: "lenders not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "lenders found",
      lenders: lenders,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "error finding lenders",
      error: error,
    });
  }
}
