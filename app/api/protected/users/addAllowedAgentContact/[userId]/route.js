import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import { prisma } from "@/utils/prismaInstance";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("user", "write");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const userId = Number(params.userId);
  // request.json() only returns the request body
  const req = await request.json();
  const agentId = req.allowedAgentContacts.toString();

  if (
    session.user.roleId !== 4 ||
    session.user.roleId !== 5 ||
    session.user.roleId !== 6
  ) {
    return NextResponse.json({
      message_type: "warning",
      message: "user not allowed to update",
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

    if (user.allowedAgentContacts.includes(agentId)) {
      return NextResponse.json({
        message_type: "warning",
        message: "contact already allowed",
      });
    }

    console.log(
      `before push user.allowedAgentContacts: ${user.allowedAgentContacts}`
    );
    user.allowedAgentContacts.push(agentId);
    console.log(
      `after push user.allowedAgentContacts: ${user.allowedAgentContacts}`
    );

    const updatedUser = await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        allowedAgentContacts: user.allowedAgentContacts,
      },
    });

    if (!updatedUser) {
      return NextResponse.json({
        message_type: "warning",
        message: "updatedUser not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "user updated",
      user: updatedUser,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({
      message_type: "warning",
      message: "user not updated",
      error: error,
    });
  }
}
