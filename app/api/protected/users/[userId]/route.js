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

  const res = await checkPermissions("user", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const userId = Number(params.userId);

  if (session.user.id !== userId && session.user.roleId !== 1) {
    return NextResponse.json({
      message_type: "warning",
      message: "user not found",
    });
  }

  try {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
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
    return NextResponse.json({
      message_type: "warning",
      message: "user not found",
      error: error,
    });
  }
}

export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("user", "write");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }
  // need to check here if the req.userId is the same as the session.user.id, if so we can let them make this update

  const userId = Number(params.userId);
  // request.json() only returns the request body
  const req = await request.json();

  if (session.user.id !== userId && session.user.roleId !== 1) {
    return NextResponse.json({
      message_type: "warning",
      message: "user not found",
    });
  }

  try {
    const user = await prisma.user.update({
      where: { id: userId },
      data: req,
    });

    if (!user) {
      return NextResponse.json({
        message_type: "warning",
        message: "user not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "user updated",
      user: user,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "user not updated",
      error: error,
    });
  }
}

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("user", "delete");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const userId = Number(params.userId);
  try {
    const user = await prisma.user.delete({
      where: {
        id: userId,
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
      message: "user deleted",
      user: user,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "user not deleted",
      error: error,
    });
  }
}
