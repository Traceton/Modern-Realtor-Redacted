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

  const res = await checkPermissions("waitlistContact", "main");
  if (res.is_allowed === false || !res.is_allowed) {
    return NextResponse.json(res);
  }

  try {
    const waitlistContacts = await prisma.waitlistContact.findMany();

    if (!waitlistContacts) {
      return NextResponse.json({
        message_type: "warning",
        message: "waitlistContacts not found",
      });
    }

    return NextResponse.json({
      message_type: "success",
      message: "waitlistContacts found",
      waitlistContacts: waitlistContacts,
    });
  } catch (error) {
    return NextResponse.json({
      message_type: "warning",
      message: "waitlistContacts not found",
      error: error,
    });
  }
}

// export async function POST(request) {
//   const req = await request.json();
//   try {
//     const waitlistContact = await prisma.waitlistContact.create({
//       data: req,
//     });

//     return NextResponse.json({
//       message_type: "success",
//       message: "waitlistContact created",
//       waitlistContact: waitlistContact,
//     });
//   } catch (error) {
//     return NextResponse.json({
//       message_type: "warning",
//       message: "waitlistContact not created",
//       error: error,
//     });
//   }
// }
