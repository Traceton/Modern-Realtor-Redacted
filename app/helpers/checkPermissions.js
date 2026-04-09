import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";

import { prisma } from "@/utils/prismaInstance";

async function checkPermissions(resourceName, resourceAction) {
  if (!resourceName || !resourceAction) {
    return {
      message_type: "error",
      message:
        "resourceName or resourceAction not found in checkPermissions function",
      is_allowed: false,
    };
  }
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return {
        message_type: "warning",
        message: "session not found",
        is_allowed: false,
      };
    }

    const roleId = Number(session.user.roleId);

    const role = await prisma.role.findUnique({
      where: {
        id: roleId,
      },
      include: {
        permissions: { include: { permission: true } },
      },
    });

    if (!role) {
      return {
        message_type: "warning",
        message: "role not found",
        is_allowed: false,
      };
    }

    if (!role.permissions) {
      return {
        message_type: "warning",
        message: "role has no permissions",
        is_allowed: false,
      };
    }

    const permission = role.permissions.filter(
      (permissionObject) =>
        permissionObject.permission.resource === resourceName &&
        permissionObject.permission.type === resourceAction
    );

    if (!permission || permission.length === 0) {
      return {
        message_type: "warning",
        message: "required permission not found on role",
        is_allowed: false,
      };
    } else {
      return {
        message_type: "success",
        message: "required permission found on role",
        is_allowed: true,
        session: session,
      };
    }
  } catch (error) {
    return {
      message_type: "error",
      message: "Could not check permissions",
      is_allowed: false,
      error: error,
    };
  }
}
export { checkPermissions };
