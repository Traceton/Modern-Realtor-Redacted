import { sendNewUserSignupToAdmin } from "@/app/helpers/sendNewUserSignupToAdmin";
import { prisma } from "@/utils/prismaInstance";
import { NextResponse } from "next/server";

export async function POST(request) {
  const req = await request.json();

  try {
    const existingUserEmail = await prisma.user.findFirst({
      where: {
        email: req.email,
      },
    });

    if (existingUserEmail) {
      return NextResponse.json({
        message_type: "warning",
        message: "User with this email already exists, please login.",
      });
    }

    const existingUserPhoneNumber = await prisma.user.findFirst({
      where: {
        phoneNumber: req.phoneNumber,
      },
    });

    if (existingUserPhoneNumber) {
      return NextResponse.json({
        message_type: "warning",
        message:
          "User with this phone number already exists, please use a different phone number.",
      });
    }

    const user = await prisma.user.create({
      data: {
        email: req.email,
        phoneNumber: req.phoneNumber,
        firstName: req.firstName,
        lastName: req.lastName,
        role: {
          connect: {
            id: 6,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json({
        message_type: "warning",
        message: "Could not create user, please contact support.",
      });
    }

    const notificationSettings = await prisma.notificationSettings.create({
      data: {
        userId: user.id,
      },
    });

    if (!notificationSettings) {
      return NextResponse.json({
        message_type: "warning",
        message: "notification settings not created. Please contact support. ",
      });
    }

    try {
      await sendNewUserSignupToAdmin(user);
      console.log(
        "New user signup notification sent successfully for:",
        user.email
      );
    } catch (emailError) {
      console.error("Failed to send new user signup notification:", emailError);
      console.error("User data:", JSON.stringify(user, null, 2));
    }

    return NextResponse.json({
      message_type: "success",
      message: "User created... ",
      user: user,
    });
  } catch (error) {
    console.log(JSON.stringify(error));
    return NextResponse.json({
      message_type: "warning",
      message: "User not created ",
      error: error,
    });
  }
}
