import { prisma } from "@/utils/prismaInstance";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const states = await prisma.state.findMany({
      include: { SponsoredLender: true },
    });

    if (!states) {
      return NextResponse.json({
        message_type: "warning",
        message: "states not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "states found",
      states: states,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message_type: "warning",
      message: "states not found",
      error: error,
    });
  }
}

// export async function POST(request) {
//   const req = await request.json();
//   console.log(req);
//   try {
//     const state = await prisma.state.create({
//       data: req,
//     });

//     return NextResponse.json({
//       message_type: "success",
//       message: "state created",
//       state: state,
//     });
//   } catch (error) {
//     console.log(JSON.stringify(error));
//     return NextResponse.json({
//       message_type: "warning",
//       message: "state not created",
//       error: error,
//     });
//   }
// }
