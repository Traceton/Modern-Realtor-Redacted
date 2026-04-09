import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { sendReviewImportRequest } from "@/app/helpers/sendReviewImportRequest";

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Only agents (roleId 3) can request review imports
    if (session.user.roleId !== 3) {
      return Response.json(
        { error: "Only agents can request review imports" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { realtorLink } = body;

    if (!realtorLink || typeof realtorLink !== "string") {
      return Response.json(
        { error: "Valid Realtor.com link is required" },
        { status: 400 }
      );
    }

    // Basic validation for URL format
    try {
      new URL(realtorLink);
    } catch (e) {
      return Response.json({ error: "Invalid URL format" }, { status: 400 });
    }

    const result = await sendReviewImportRequest(
      session.user.email,
      session.user.firstName + " " + session.user.lastName,
      realtorLink
    );

    if (result.success) {
      return Response.json(
        { message: "Review import request submitted successfully" },
        { status: 200 }
      );
    } else {
      return Response.json(
        { error: "Failed to send review import request" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error processing review import request:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
