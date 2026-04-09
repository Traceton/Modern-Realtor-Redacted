import { prisma } from "@/utils/prismaInstance";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const stateId = Number(params.stateId);

  try {
    const cities = await prisma.city.findMany({
      where: {
        stateId: stateId,
        live: true,
      },
    });

    if (!cities) {
      return NextResponse.json({
        message_type: "warning",
        message: "cities not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "cities found",
      cities: cities,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "error finding cities",
      error: error,
    });
  }
}
