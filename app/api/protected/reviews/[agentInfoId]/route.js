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

  // const res = await checkPermissions("reviews", "read");
  // if (res.is_allowed === false || !res.is_allowed) {
  //   return NextResponse.json(res);
  // }

  const agentInfoId = Number(params.agentInfoId);

  try {
    const reviews = await prisma.review.findMany({
      where: {
        agentInfoId: agentInfoId,
      },
    });

    if (!reviews) {
      return NextResponse.json({
        message_type: "warning",
        message: "reviews not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "reviews found",
      reviews: reviews,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "error finding reviews",
      error: error,
    });
  }
}

// export async function DELETE(request, { params }) {
//   const session = await getServerSession(authOptions);
//   if (!session) {
//     redirect("/api/auth/signin");
//   }

//   const res = await checkPermissions("reviews", "delete");
//   if (res.is_allowed === false || !res.is_allowed) {
//     return NextResponse.json(res);
//   }

//   const agentId = Number(params.agentId);
//   try {
//     const reviews = await prisma.reviews.delete({
//       where: {
//         agentId: agentId,
//       },
//     });

//     if (!reviews) {
//       return NextResponse.json({
//         message_type: "warning",
//         message: "reviews not found",
//       });
//     }

//     return NextResponse.json({
//       message_type: "success",
//       message: "reviews deleted",
//       reviews: reviews,
//     });
//   } catch (error) {
//     return NextResponse.json({
//       message_type: "warning",
//       message: "reviews not deleted",
//       error: error,
//     });
//   }
// }
