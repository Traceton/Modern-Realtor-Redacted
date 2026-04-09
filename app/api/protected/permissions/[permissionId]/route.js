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

  const res = await checkPermissions("permission", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const permissionId = Number(params.permissionId);
  try {
    const permission = await prisma.permission.findUnique({
      where: {
        id: permissionId,
      },
    });

    if (!permission) {
      return NextResponse.json({
        message_type: "warning",
        message: "permission not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "permission found",
      permission: permission,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "error",
      message: "permission not found",
      error: error,
      permissionId: permissionId,
    });
  }
}

export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("permission", "write");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const permissionId = Number(params.permissionId);
  // request.json() only returns the request body
  const req = await request.json();

  try {
    const permission = await prisma.permission.update({
      where: { id: permissionId },
      data: req,
    });

    if (!permission) {
      return NextResponse.json({
        message_type: "warning",
        message: "permission not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "permission updated",
      permission: permission,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "permission not updated",
      error: error,
    });
  }
}

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("permission", "delete");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const permissionId = Number(params.permissionId);
  try {
    const permission = await prisma.permission.delete({
      where: {
        id: permissionId,
      },
    });

    if (!permission) {
      return NextResponse.json({
        message_type: "warning",
        message: "permission not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "permission deleted",
      permission: permission,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "permission not deleted",
      error: error,
    });
  }
}
