import { NextResponse } from "next/server";
import { getArticle } from "@/lib/intercom";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ articleId: string }> }
) {
  try {
    const { articleId } = await params;
    const article = await getArticle(articleId);
    return NextResponse.json(article);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch article" },
      { status: 500 }
    );
  }
}
