import { env } from "@/lib/env";
import { projectContract, projectListContract } from "@mingull/contracts/projects";
import { decodeCursor, encodeCursor } from "../utils";
import { ProjectRepository } from "./repository";

export const createProjectService = (projectRepo: ProjectRepository) => ({
	getProjects: async ({ locale, cursor, limit = 10, order = "desc" }: { locale: string; cursor?: string; limit?: number; order?: "asc" | "desc" }) => {
		const cursorKey = decodeCursor(cursor);
		const { projects, nextCursorKey } = await projectRepo.findMany({ locale, cursor: cursorKey, limit, order });
		const parsedProjects = projects
			.map((row) => {
				const translation = row.translations[0];
				if (!translation) {
					return null;
				}

				return {
					...row,
					tags: row.tags.map((tag) => tag.tag),
					image: row.image ? `${env.BASE_API_URL}${row.image}` : null,
					...translation,
				};
			})
			.filter((post) => post !== null);

		const nextCursor = nextCursorKey ? encodeCursor(nextCursorKey) : null;

		return projectListContract.parseAsync({
			projects: parsedProjects,
			nextCursor,
		});
	},
	getProjectBySlug: async ({ locale, slug }: { locale: string; slug: string }) => {
		const row = await projectRepo.findBySlug(locale, slug);
		if (!row) return null;

		const translation = row.translations[0];
		if (!translation) return null;

		return projectContract.parseAsync({
			...row,
			tags: row.tags.map((tag) => tag.tag),
			image: row.image ? `${env.BASE_API_URL}${row.image}` : null,
			...translation,
			id: row.id,
		});
	},
});
export type ProjectService = ReturnType<typeof createProjectService>;
