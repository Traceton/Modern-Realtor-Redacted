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

  const res = await checkPermissions("basicOffer", "read");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const basicOfferId = Number(params.basicOfferId);

  // get the seller user here also?
  try {
    const basicOffer = await prisma.basicOffer.findUnique({
      where: {
        id: basicOfferId,
      },
      include: {
        address: { include: { user: true, city: true, state: true } },
        buyerInfo: {
          include: {
            user: true,
            destinationCity: true,
            destinationState: true,
          },
        },
        agent: {
          omit: {
            stripeCustomerId: true,
          },
        },
      },
    });

    if (!basicOffer) {
      return NextResponse.json({
        message_type: "warning",
        message: "basicOffer not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "basicOffer found",
      basicOffer: basicOffer,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "error finding basicOffer",
      error: error,
    });
  }
}

export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("basicOffer", "write");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const basicOfferId = Number(params.basicOfferId);
  // request.json() only returns the request body
  const req = await request.json();

  try {
    const basicOffer = await prisma.basicOffer.update({
      where: { id: basicOfferId },
      data: req,
    });

    if (!basicOffer) {
      return NextResponse.json({
        message_type: "warning",
        message: "basicOffer not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "basicOffer updated",
      basicOffer: basicOffer,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "basicOffer not updated",
      error: error,
    });
  }
}

// export async function DELETE(request, { params }) {
//   const session = await getServerSession(authOptions);
//   if (!session) {
//     redirect("/api/auth/signin");
//   }

//   const res = await checkPermissions("basicOffer", "delete");
//   if (res.is_allowed === false || !res.is_allowed) {
//     return NextResponse.json(res);
//   }

//   const basicOfferId = Number(params.basicOfferId);
//   try {
//     const basicOffer = await prisma.basicOffer.delete({
//       where: {
//         id: basicOfferId,
//       },
//     });

//     if (!basicOffer) {
//       return NextResponse.json({
//         message_type: "warning",
//         message: "basicOffer not found",
//       });
//     }

//     return NextResponse.json({
//       message_type: "success",
//       message: "basicOffer deleted",
//       basicOffer: basicOffer,
//     });
//   } catch (error) {
//     return NextResponse.json({
//       message_type: "warning",
//       message: "basicOffer not deleted",
//       error: error,
//     });
//   }
// }
