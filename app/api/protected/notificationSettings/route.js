import { checkPermissions } from "@/app/helpers/checkPermissions";
import { prisma } from "@/utils/prismaInstance";
import { NextResponse } from "next/server";

export async function POST(request) {
  const req = await request.json();

  const res = await checkPermissions("notificationSettings", "create");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  try {
    const notificationSettings = await prisma.notificationSettings.create({
      data: {
        userId: Number(req.userId),
        email: req.email,
        sms: req.sms,
      },
    });

    if (!notificationSettings) {
      return NextResponse.json({
        message_type: "warning",
        message: "notificationSettings not created",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "notificationSettings created",
      notificationSettings: notificationSettings,
    });
  } catch (error) {
    console.log(JSON.stringify(error));
    return NextResponse.json({
      message_type: "warning",
      message: "notificationSettings not created",
      error: error,
    });
  }
}
