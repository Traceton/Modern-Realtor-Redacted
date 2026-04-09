import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";

async function getMyRole() {
  const session = await getServerSession(authOptions);

  try {
    const role = await prisma.role.findUnique({
      where: {
        id: session.user.roleId,
      },
    });

    if (!role) {
      return {
        message_type: "warning",
        message: "role not found",
      };
    }

    return {
      message_type: "success",
      message: "role found",
      role: role,
    };
  } catch (error) {
    return {
      message_type: "warning",
      message: "role not found",
      error: error,
    };
  }
}
export { getMyRole };
