"use server";

import { PostResponse } from "@/features/posts/types";
import { env } from "@/lib/env";
import { postContract } from "@mingull/contracts/posts";
import { phraseOf, statusOf, type ApiResult } from "@mingull/http";
import { Locale } from "next-intl";

export const getPostBySlug = async (locale: Locale, slug: string): Promise<PostResponse | null> => {
	const response = await fetch(`${env.FULL_API_URL}/content/posts/${encodeURIComponent(slug)}?locale=${encodeURIComponent(locale)}`);
	if (!response.headers.get("content-type")?.includes("application/json")) {
		throw new Error(`Post API returned a non-JSON response (${response.status})`);
	}

	if (response.status === 404) return null;
	if (!response.ok) throw new Error(`Post API request failed (${response.status})`);

	const result = (await response.json()) as ApiResult<PostResponse>;

	if (result?.status !== statusOf("Ok") || result?.statusCode !== phraseOf("Ok")) {
		throw new Error(`Error fetching post: ${result?.message ?? "Invalid response"}`);
	}

	if (!result.data) throw new Error("Post response did not include data");

	const { publishedAt, createdAt, updatedAt } = result.data;
	const parsed = postContract.safeParse({
		...result.data,
		publishedAt: typeof publishedAt === "string" || typeof publishedAt === "number" ? new Date(publishedAt) : publishedAt,
		createdAt: typeof createdAt === "string" || typeof createdAt === "number" ? new Date(createdAt) : createdAt,
		updatedAt: typeof updatedAt === "string" || typeof updatedAt === "number" ? new Date(updatedAt) : updatedAt,
	});

	if (!parsed.success) {
		throw new Error("Invalid post data received", { cause: parsed.error });
	}

	return parsed.data;
};
