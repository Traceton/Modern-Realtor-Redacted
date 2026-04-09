import { prisma } from "@/utils/prismaInstance";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { NextResponse } from "next/server";
import { checkPermissions } from "@/app/helpers/checkPermissions";

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/api/auth/signin");
  }

  // const res = await checkPermissions("review", "create");
  // if (res.is_allowed === false || !res.is_allowed) {
  //   return NextResponse.json(res);
  // }

  const req = await request.json();
  console.log(req);

  const agentInfoId = Number(req.agentInfoId);
  const rating = Number(req.rating);
  const reviewerId = Number(req.reviewerId);

  try {
    const review = await prisma.review.create({
      data: {
        rating: rating,
        reviewerId: reviewerId,
        title: req.title,
        content: req.content,
        agent: {
          connect: {
            id: agentInfoId,
          },
        },
      },
    });

    return NextResponse.json({
      message_type: "success",
      message: "review created",
      review: review,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "review not created",
      error: error,
    });
  }
}
