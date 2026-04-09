import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import { prisma } from "@/utils/prismaInstance";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }
  // create the permission for this and enter in seeder -> agent:main,agent:read
  const res = await checkPermissions("address", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const addressId = Number(params.addressId);
  //   technically should only return info if they are a agent, though right now only agents have service CITIES
  try {
    const address = await prisma.address.findUnique({
      where: {
        id: addressId,
      },
      include: {
        user: {
          omit: {
            email: true,
            phoneNumber: true,
            firstName: true,
            lastName: true,
          },
        },
        city: true,
        state: true,
      },
    });

    if (!address) {
      return NextResponse.json({
        message_type: "warning",
        message: "address not found",
      });
    }

    if (session.user.roleId !== 3 && address.user.id !== session.user.id) {
      return NextResponse.json({
        message_type: "warning",
        message: "You don't have permission to read this address info.",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "address found",
      address: address,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "address not found",
      error: error,
    });
  }
}

export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("address", "write");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const addressId = Number(params.addressId);
  // request.json() only returns the request body
  const req = await request.json();

  try {
    const address = await prisma.address.update({
      where: {
        id: addressId,
      },
      data: req,
    });

    if (!address) {
      return NextResponse.json({
        message_type: "warning",
        message: "address not found",
      });
    }
    if (address.userId !== session.user.id) {
      return NextResponse.json({
        message_type: "warning",
        message: "You don't have permission to update this address info.",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "address updated",
      address: address,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "address not updated",
      error: error,
    });
  }
}
