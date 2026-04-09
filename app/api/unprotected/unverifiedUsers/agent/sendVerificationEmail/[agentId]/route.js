import { prisma } from "@/utils/prismaInstance";
import { NextResponse } from "next/server";
import { sendLicenseVerificationEmail } from "@/app/helpers/sendLicenseVerificationEmail";

export async function POST(request, { params }) {
  const agentId = Number(params.agentId);

  if (!agentId) {
    return NextResponse.json({
      message_type: "warning",
      message: "agentId not found",
    });
  }

  try {
    const user = await prisma.user.findUnique({
      where: {
        id: agentId,
        roleId: 3,
      },
      select: {
        email: true,
        firstName: true,
        lastName: true,
      },
    });

    if (!user) {
      return NextResponse.json({
        message_type: "warning",
        message: "user not found",
      });
    }

    // Send the verification email
    const emailResult = await sendLicenseVerificationEmail(
      user.email,
      user.firstName,
      user.lastName
    );

    if (emailResult.success) {
      return NextResponse.json({
        message_type: "success",
        message: "Verification email sent successfully",
      });
    } else {
      return NextResponse.json({
        message_type: "warning",
        message: "Failed to send verification email",
        error: emailResult.error,
      });
    }
  } catch (error) {
    console.error("Error in sendVerificationEmail:", error);
    return NextResponse.json({
      message_type: "error",
      message: "Failed to send verification email",
      error: error.message,
    });
  }
}
