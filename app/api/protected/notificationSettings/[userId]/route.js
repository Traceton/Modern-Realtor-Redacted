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

  const res = await checkPermissions("notificationSettings", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const userId = Number(params.userId);

  try {
    const notificationSettings = await prisma.notificationSettings.findUnique({
      where: {
        userId: userId,
      },
    });

    if (!notificationSettings) {
      return NextResponse.json({
        message_type: "warning",
        message: "notificationSettings not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "notificationSettings found",
      notificationSettings: notificationSettings,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "error finding notificationSettings",
      error: error,
    });
  }
}

export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("notificationSettings", "write");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const userId = Number(params.userId);
  // request.json() only returns the request body
  const req = await request.json();

  try {
    const notificationSettings = await prisma.notificationSettings.update({
      where: { userId: userId },
      data: {
        userId: req.userId,
        email: req.email,
        sms: req.sms,
      },
    });

    if (!notificationSettings) {
      return NextResponse.json({
        message_type: "warning",
        message: "notificationSettings not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "notificationSettings updated",
      notificationSettings: notificationSettings,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "notificationSettings not updated",
      error: error,
    });
  }
}

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("notificationSettings", "delete");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const userId = Number(params.userId);
  try {
    const notificationSettings = await prisma.notificationSettings.delete({
      where: {
        userId: userId,
      },
    });

    if (!notificationSettings) {
      return NextResponse.json({
        message_type: "warning",
        message: "notificationSettings not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "notificationSettings deleted",
      notificationSettings: notificationSettings,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "notificationSettings not deleted",
      error: error,
    });
  }
}
