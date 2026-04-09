import { prisma } from "@/utils/prismaInstance";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const careerPostings = await prisma.careerPosting.findMany({});

    if (!careerPostings) {
      return NextResponse.json({
        message_type: "warning",
        message: "careerPostings not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "careerPostings found",
      careerPostings: careerPostings,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "error finding careerPostings",
      error: error,
    });
  }
}
