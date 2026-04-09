import { prisma } from "@/utils/prismaInstance";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { NextResponse } from "next/server";
import { checkPermissions } from "@/app/helpers/checkPermissions";

// export async function GET(request) {
//   const session = await getServerSession(authOptions);
//   if (!session) {
//     redirect("/api/auth/signin");
//   }

//   const res = await checkPermissions("basicOffer", "main");
//   if (res.is_allowed === false || !res.is_allowed) {
//     return NextResponse.json(res);
//   }

//   try {
//     const basicOffers = await prisma.basicOffer.findMany({
//       orderBy: {
//         id: "asc",
//       },
//     });

//     if (!basicOffers) {
//       return NextResponse.json({
//         message_type: "warning",
//         message: "basicOffers not found",
//       });
//     }

//     return NextResponse.json({
//       message_type: "success",
//       message: "basicOffers found",
//       basicOffers: basicOffers,
//     });
//   } catch (error) {
//     console.log(error);
//     return NextResponse.json({
//       message_type: "warning",
//       message: "basicOffers not found",
//       error: error,
//     });
//   }
// }

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  const res = await checkPermissions("basicOffer", "create");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  const req = await request.json();

  const addressId = Number(req.addressId);
  const commissionOfferPercentage = Number(req.commissionOfferPercentage);

  try {
    const basicOffer = await prisma.basicOffer.create({
      data: {
        message: req.message,
        commissionOfferPercentage: commissionOfferPercentage,
        sellerId: req.sellerId,
        user: {
          connect: {
            id: session.user.id,
          },
        },
        address: {
          connect: {
            id: addressId,
          },
        },
      },
    });

    return NextResponse.json({
      message_type: "success",
      message: "basicOffer created",
      basicOffer: basicOffer,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "basicOffer not created",
      error: error,
    });
  }
}
