import { getProjects } from "@/features/projects/actions/get-projects";
import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { ProjectItem } from "./project-item";

export default async function RecentProjects() {
	const locale = await getLocale();
	const t = await getTranslations("nav.projects");
	const { projects } = await getProjects(locale, 4);

	const isEmpty = projects.length === 0;

	return (
		<section id="projects">
			<div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
				<h2 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">{t("recent")}</h2>
				<div className="text-center">
					<Link
						href="/projects"
						className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm font-medium underline decoration-1 underline-offset-4 transition-colors"
					>
						<span>
							{t("view-all")} <span aria-hidden="true">→</span>
						</span>
					</Link>
				</div>
			</div>
			{isEmpty ?
				<p className="text-muted-foreground text-center">{t("no-recent-projects")}</p>
			:	<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
					{projects.map((project) => (
						<ProjectItem key={project.slug} project={project} />
					))}
				</div>
			}
		</section>
	);
}
