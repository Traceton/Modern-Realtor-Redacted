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

  const res = await checkPermissions("superAdmin", "dashboard");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  try {
    // changed from User.
    const users = await prisma.user.findMany();

    if (!users) {
      return NextResponse.json({
        message_type: "warning",
        message: "users not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "users found",
      users: users,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "users not found",
      error: error,
    });
  }
}

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("user", "create");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  try {
    const user = await prisma.user.create({
      data: request.body,
    });

    return NextResponse.json({
      message_type: "success",
      message: "user created",
      user: user,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "user not created",
      error: error,
    });
  }
}
