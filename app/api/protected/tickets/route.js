import { prisma } from "../../../../utils/prismaInstance";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../../auth/[...nextauth]/route";
import { NextResponse } from "next/server";
import { checkPermissions } from "@/app/helpers/checkPermissions";

export async function GET(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("ticket", "main");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  try {
    const tickets = await prisma.ticket.findMany();

    if (!tickets) {
      return NextResponse.json({
        message_type: "warning",
        message: "tickets not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "tickets found",
      tickets: tickets,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "tickets not found",
      error: error,
    });
  }
}

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("ticket", "create");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const req = await request.json();
  try {
    const ticket = await prisma.ticket.create({
      data: req,
    });

    return NextResponse.json({
      message_type: "success",
      message: "ticket created",
      ticket: ticket,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "ticket not created",
      error: error,
    });
  }
}
