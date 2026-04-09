import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { checkPermissions } from "@/app/helpers/checkPermissions";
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

  const basicOfferId = Number(params.basicOfferId);
  // request.json() only returns the request body
  const req = await request.json();

  try {
    const basicOffer = await prisma.basicOffer.update({
      where: { id: basicOfferId },
      data: {
        agentContacted: req.agentContacted,
      },
    });

    if (!basicOffer) {
      return NextResponse.json({
        message_type: "warning",
        message: "basicOffer not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "basicOffer updated",
      basicOffer: basicOffer,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "basicOffer not updated",
      error: error,
    });
  }
}
