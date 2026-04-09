import { prisma } from "@/utils/prismaInstance";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const agentId = Number(params.agentId);

  if (!agentId) {
    return NextResponse.json({
      message_type: "warning",
      message: "agentId not found",
    });
  }

  try {
    const email = await prisma.user.findUnique({
      where: {
        id: agentId,
        roleId: 3,
      },
      select: {
        email: true,
      },
    });

    if (!email) {
      return NextResponse.json({
        message_type: "warning",
        message: "email not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "email found",
      email: email,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "email not found",
      error: error,
    });
  }
}
