"use server";

import { env } from "@/lib/env";
import { projectContract } from "@mingull/contracts/projects";
import { ApiResult, phraseOf, statusOf } from "@mingull/http";
import { Locale } from "next-intl";
import { ProjectResponse } from "../types";

export const getProjectBySlug = async (locale: Locale, slug: string): Promise<ProjectResponse | null> => {
	console.log(`${env.FULL_API_URL}/content/projects/${encodeURIComponent(slug)}?locale=${encodeURIComponent(locale)}`);
	const response = await fetch(`${env.FULL_API_URL}/content/projects/${encodeURIComponent(slug)}?locale=${encodeURIComponent(locale)}`);
	if (!response.headers.get("content-type")?.includes("application/json")) {
		throw new Error(`Project API returned a non-JSON response (${response.status})`);
	}

	if (response.status === 404) return null;
	if (!response.ok) throw new Error(`Project API request failed (${response.status})`);

	const result = (await response.json()) as ApiResult<ProjectResponse>;

	if (result?.status !== statusOf("Ok") || result?.statusCode !== phraseOf("Ok")) {
		throw new Error(`Error fetching project: ${result?.message ?? "Invalid response"}`);
	}

	if (!result.data) throw new Error("Project response did not include data");

	// const normalizedData = {
	// 	...result.data,
	// 	publishedAt: typeof result.data.publishedAt === "string" || typeof result.data.publishedAt === "number" ? new Date(result.data.publishedAt) : result.data.publishedAt,
	// };

	// const parsed = await projectContract.safeParseAsync(normalizedData);

	// if (!parsed.success) {
	// 	console.error("Invalid project metadata received:", parsed.error);
	// 	return null;
	// }

	// return parsed.data;
	const { publishedAt, createdAt, updatedAt } = result.data;
	const parsed = projectContract.safeParse({
		...result.data,
		publishedAt: typeof publishedAt === "string" || typeof publishedAt === "number" ? new Date(publishedAt) : publishedAt,
		createdAt: typeof createdAt === "string" || typeof createdAt === "number" ? new Date(createdAt) : createdAt,
		updatedAt: typeof updatedAt === "string" || typeof updatedAt === "number" ? new Date(updatedAt) : updatedAt,
	});

	if (!parsed.success) {
		throw new Error("Invalid project data received", { cause: parsed.error });
	}

	return parsed.data;
};
