import { Projects } from "@/features/projects/components/projects";
import { getProjects } from "@/features/projects/actions/get-projects";
import { getLocale } from "next-intl/server";

export default async function ProjectsPage() {
	const locale = await getLocale();
	const { projects } = await getProjects(locale);

	return (
		<section className="py-24">
			<Projects projects={projects} />
		</section>
	);
}
