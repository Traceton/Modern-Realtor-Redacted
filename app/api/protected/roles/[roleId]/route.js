import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import { filterFinalPermissionsByRole } from "@/app/helpers/filterFinalPermissionsByRole";
import { prisma } from "@/utils/prismaInstance";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("role", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const roleId = Number(params.roleId);

  try {
    const role = await prisma.role.findUnique({
      where: {
        id: roleId,
      },
      include: {
        permissions: { include: { permission: true } },
      },
    });

    if (!role) {
      return NextResponse.json({
        message_type: "warning",
        message: "role not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "role found",
      role: role,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "role not found",
      error: error,
    });
  }
}

export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("role", "write");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const roleId = Number(params.roleId);
  // request.json() only returns the request body
  const req = await request.json();

  // The user updating a role must have the permissions they want to assign to the role
  let finalPermissions = await filterFinalPermissionsByRole(req.permissions);
  try {
    const role = await prisma.role.update({
      where: { id: roleId },

      data: {
        name: req.name,
        description: req.description,

        permissions: {
          deleteMany: {},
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
        message: "role not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "role updated",
      role: role,
    });
  } catch (error) {
    // error wasn't being returned in the json object
    console.log(
      `error in api/protected/roles/[roleId]/route.js -------- > ${error}`
    );
    return NextResponse.json({
      message_type: "error",
      message: "role not updated",
      error: error,
    });
  }
}

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("role", "delete");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const roleId = Number(params.roleId);
  try {
    const role = await prisma.role.update({
      where: {
        id: roleId,
      },
      data: {
        permissions: {
          deleteMany: {},
        },
      },
    });

    const roleDelete = await prisma.role.delete({
      where: {
        id: roleId,
      },
    });

    if (!role || !roleDelete) {
      return NextResponse.json({
        message_type: "warning",
        message: "role not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "role deleted",
      role: role,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "role not deleted",
      error: error,
    });
  }
}
