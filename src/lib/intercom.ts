import { ArticleFull } from "./types";

const API_KEY = process.env.INTERCOM_API_KEY!;
const BASE_URL = "https://api.intercom.io";

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  Accept: "application/json",
  "Content-Type": "application/json",
  "Intercom-Version": "2.11",
};

export async function getArticle(articleId: string): Promise<ArticleFull> {
  const res = await fetch(`${BASE_URL}/articles/${articleId}`, {
    headers,
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Intercom API error: ${res.status}`);
  }

  const article = await res.json();
  return {
    id: String(article.id),
    title: article.title || "Untitled",
    description: article.description || "",
    body: article.body || "",
    parentId: article.parent_id,
    parentType: article.parent_type,
    state: article.state,
    url: article.url,
  };
}
