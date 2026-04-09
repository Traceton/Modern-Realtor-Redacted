import { prisma } from "../../../../utils/prismaInstance";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../../auth/[...nextauth]/route";

import { NextResponse } from "next/server";
import { checkPermissions } from "@/app/helpers/checkPermissions";

export async function GET(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("permission", "main");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  try {
    const permissions = await prisma.permission.findMany();

    if (!permissions) {
      return NextResponse.json({
        message_type: "warning",
        message: "permissions not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "permissions found",
      permissions: permissions,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "permissions not found",
      error: error,
    });
  }
}

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("permission", "create");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const req = await request.json();
  try {
    const permission = await prisma.permission.create({
      data: req,
    });

    return NextResponse.json({
      message_type: "success",
      message: "permission created",
      permission: permission,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "permission not created",
      error: error,
    });
  }
}
