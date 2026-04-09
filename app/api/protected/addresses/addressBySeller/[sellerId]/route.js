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
  // verify these permissions work for the use case(should only return addresses that match the sellerId)
  const res = await checkPermissions("address", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }
  const sellerId = Number(params.sellerId);

  if (session.user.id !== sellerId) {
    return NextResponse.json({
      message_type: "warning",
      message: "You are not authorized to view this page",
    });
  }

  try {
    const address = await prisma.address.findMany({
      where: {
        userId: sellerId,
      },
    });

    if (!address) {
      return NextResponse.json({
        message_type: "warning",
        message: "address not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "address found",
      address: address,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "address not found",
      error: error,
    });
  }
}
