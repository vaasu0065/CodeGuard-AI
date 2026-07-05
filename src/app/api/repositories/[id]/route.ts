import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { success } = await checkRateLimit(`del-repo:${session.user.id}`);
    if (!success) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    const repo = await db.repository.findUnique({
      where: { id },
    });

    if (!repo || repo.userId !== session.user.id) {
      return NextResponse.json({ error: "Repository not found or unauthorized" }, { status: 404 });
    }

    await db.repository.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Repository disconnected successfully" }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/repositories/[id] error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
