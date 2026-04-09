import { prisma } from "../../../../utils/prismaInstance";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../../auth/[...nextauth]/route";

import { NextResponse } from "next/server";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import { filterFinalPermissionsByRole } from "@/app/helpers/filterFinalPermissionsByRole";

export async function GET(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("role", "main");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  try {
    const roles = await prisma.role.findMany();

    if (!roles) {
      return NextResponse.json({
        message_type: "warning",
        message: "roles not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "roles found",
      roles: roles,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "roles not found",
      error: error,
    });
  }
}

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("role", "create");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const req = await request.json();

  // The user creating a role must have the permissions they want to assign to the role
  let finalPermissions = await filterFinalPermissionsByRole(req.permissions);

  try {
    const role = await prisma.role.create({
      data: {
        name: req.name,
        description: req.description,
        permissions: {
          create: finalPermissions.permissions.map((permission) => ({
            permission: { connect: { id: permission.id } },
          })),
        },
      },
      include: {
        permissions: true,
      },
    });

    if (!role) {
      return NextResponse.json({
        message_type: "warning",
        message: "role not created",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "role created",
      role: role,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "role not created",
      error: error,
    });
  }
}
