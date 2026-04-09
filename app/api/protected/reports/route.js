import { prisma } from "@/utils/prismaInstance";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "../../auth/[...nextauth]/route";
import { checkPermissions } from "@/app/helpers/checkPermissions";

export async function GET(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("report", "main");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  try {
    const reports = await prisma.report.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    if (!reports) {
      return NextResponse.json({
        message_type: "warning",
        message: "reports not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "reports found",
      reports: reports,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "reports not found",
      error: error,
    });
  }
}
