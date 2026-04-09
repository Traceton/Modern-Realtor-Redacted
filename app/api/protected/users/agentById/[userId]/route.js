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

  const res = await checkPermissions("agent", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const userId = Number(params.userId);

  try {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      // dont omit stripe customer id here, breaks signup flow
      include: {
        agentInfo: {
          include: {
            serviceCity: {
              include: {
                state: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json({
        message_type: "warning",
        message: "user not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "user found",
      user: user,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({
      message_type: "warning",
      message: "user not found",
      error: error,
    });
  }
}
