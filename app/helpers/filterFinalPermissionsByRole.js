import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

// This function is used to filter the permissions that the user has access to based on their user role
// A user should only be able to access/assign the permissions that are assigned to their role

async function filterFinalPermissionsByRole(requestPermissions) {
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
export { filterFinalPermissionsByRole };
