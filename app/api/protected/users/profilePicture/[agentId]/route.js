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

  const res = await checkPermissions("agentDashboard", "main");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const agentId = Number(params.agentId);

  if (session.user.id !== agentId) {
    return NextResponse.json({
      message_type: "warning",
      message: "user not allowed to get profile picture",
    });
  }

  try {
    const profilePictureUrl = await prisma.user.findUnique({
      where: {
        id: agentId,
      },
      select: {
        tempProfilePicUrl: true,
      },
    });

    if (!profilePictureUrl) {
      return NextResponse.json({
        message_type: "warning",
        message: "profilePictureUrl not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "profilePictureUrl found",
      profilePictureUrl: profilePictureUrl,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({
      message_type: "warning",
      message: "profilePictureUrl not found",
      error: error,
    });
  }
}

export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("agentDashboard", "main");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }
  const req = await request.json();

  const agentId = Number(params.agentId);

  if (session.user.id !== agentId) {
    return NextResponse.json({
      message_type: "warning",
      message: "user not allowed to update profile picture",
    });
  }

  try {
    const profilePictureUrl = await prisma.user.update({
      where: {
        id: agentId,
      },
      data: {
        tempProfilePicUrl: req.tempProfilePicUrl,
      },
      select: {
        tempProfilePicUrl: true,
      },
    });

    if (!profilePictureUrl) {
      return NextResponse.json({
        message_type: "warning",
        message: "profilePictureUrl not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "profilePictureUrl found",
      profilePictureUrl: profilePictureUrl,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({
      message_type: "warning",
      message: "profilePictureUrl not found",
      error: error,
    });
  }
}
