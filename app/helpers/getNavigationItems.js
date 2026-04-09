import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

// modify this to get the navigation items

async function getNavigationItems() {
  const session = await getServerSession(authOptions);
  const userRoleIdFromSession = session.user.roleId;
  let finalPermissions = [];
  try {
    const userRole = await prisma.role.findUnique({
      where: {
        id: userRoleIdFromSession,
      },
      include: {
        permissions: { include: { permission: true } },
      },
    });

    // modify this to get the navigation items
    if (userRole) {
      requestPermissions.forEach((permission) => {
        const permissionFound = userRole.permissions.find(
          (userRolePermission) =>
            userRolePermission.permission.id === permission.id
        );
        if (permissionFound) {
          finalPermissions.push(permissionFound.permission);
        }
      });
    } else {
      return NextResponse.json({
        message_type: "error",
        message: "user role not found in api/protected/roles/[roleId]/route.js",
      });
    }
  } catch (error) {
    return NextResponse.json({
      message_type: "error",
      message: "role not found",
      error: error,
    });
  }
  return {
    message_type: "success",
    message: "final permissions generated",
    permissions: finalPermissions,
  };
}
export { getNavigationItems };
