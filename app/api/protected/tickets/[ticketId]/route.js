import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import { prisma } from "@/utils/prismaInstance";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("ticket", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const ticketId = Number(params.ticketId);

  try {
    const ticket = await prisma.ticket.findUnique({
      where: {
        id: ticketId,
      },
    });

    if (!ticket) {
      return NextResponse.json({
        message_type: "warning",
        message: "ticket not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "ticket found",
      ticket: ticket,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "ticket not found",
      error: error,
    });
  }
}

export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("ticket", "write");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const ticketId = Number(params.ticketId);
  // request.json() only returns the request body
  const req = await request.json();

  try {
    const ticket = await prisma.ticket.update({
      where: { id: ticketId },
      data: req,
    });

    if (!ticket) {
      return NextResponse.json({
        message_type: "warning",
        message: "ticket not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "ticket updated",
      ticket: ticket,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "ticket not updated",
      error: error,
    });
  }
}

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("ticket", "delete");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const ticketId = Number(params.ticketId);
  try {
    const ticket = await prisma.ticket.delete({
      where: {
        id: ticketId,
      },
    });

    if (!ticket) {
      return NextResponse.json({
        message_type: "warning",
        message: "ticket not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "ticket deleted",
      ticket: ticket,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "ticket not deleted",
      error: error,
    });
  }
}
