import { prisma } from "@/utils/prismaInstance";
import { NextResponse } from "next/server";
import { sendReportToAdmin } from "@/app/helpers/sendReportToAdmin";

export async function POST(request) {
  const req = await request.json();

  try {
    const report = await prisma.report.create({
      data: {
        email: req.email,
        phoneNumber: req.phoneNumber,
        description: req.description,
        internal: req.internal,
      },
    });

    // Send email notification to admin
    try {
      await sendReportToAdmin(report);
    } catch (emailError) {
      console.error("Failed to send report email notification:", emailError);
      // Continue with the request even if email fails
    }

    return NextResponse.json({
      message_type: "success",
      message: "report created ",
      report: report,
    });
  } catch (error) {
    console.log(JSON.stringify(error));
    return NextResponse.json({
      message_type: "warning",
      message: "report not created ",
      error: error,
    });
  }
}
