import { cn } from "@mingull/ui/lib/utils";
import { getTranslations } from "next-intl/server";

export interface ExperienceItem {
	id: string;
	title: string;
	company: string;
	period: string;
	description: string;
	skills?: string[];
}

const EXPERIENCE_DATA: ExperienceItem[] = [
	{
		id: "1",
		title: "Full Stack Developer",
		company: "Your Company",
		period: "2024 - Present",
		description: "Building modern web applications with React and Node.js",
		skills: ["React", "TypeScript", "Node.js", "PostgreSQL"],
	},
	{
		id: "2",
		title: "Frontend Developer",
		company: "Previous Company",
		period: "2023 - 2024",
		description: "Developed responsive user interfaces and improved performance",
		skills: ["React", "Tailwind CSS", "JavaScript"],
	},
	{
		id: "3",
		title: "Junior Developer",
		company: "Starting Company",
		period: "2022 - 2023",
		description: "Learned and implemented web development best practices",
		skills: ["HTML", "CSS", "JavaScript"],
	},
];

export async function ExperienceTimeline() {
	const t = await getTranslations("nav.experience");

	return (
		<section className="pb-10" id="experience">
			<div className="mb-12">
				<h2 className="text-3xl font-bold sm:text-4xl">{t("title")}</h2>
				<p className="text-muted-foreground mt-2 text-base">{t("subtitle")}</p>
			</div>

			<div className="relative flex flex-col gap-8">
				<div aria-hidden="true" className="from-primary via-primary/50 absolute top-0 bottom-0 left-2 w-0.5 -translate-x-1/2 bg-linear-to-b to-transparent md:left-1/2" />

				{EXPERIENCE_DATA.map((item, index) => (
					<div key={item.id} className="relative pl-8 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
						<div
							aria-hidden="true"
							className={cn(
								"border-muted-foreground/50 absolute top-[30px] left-2 w-6 border-t border-dashed md:w-8",
								index % 2 === 0 ? "md:right-1/2 md:left-auto" : "md:left-1/2",
							)}
						/>
						<div aria-hidden="true" className="border-primary bg-background absolute top-6 left-2 size-3 -translate-x-1/2 rounded-full border-2 md:left-1/2" />

						<div className={cn("bg-card rounded-lg border p-6 shadow-sm transition-shadow hover:shadow-md", index % 2 === 1 && "md:col-start-2")}>
							<div className="flex items-start justify-between gap-4">
								<div className="flex-1">
									<h3 className="text-lg font-semibold">{item.title}</h3>
									<p className="text-primary text-sm font-medium">{item.company}</p>
									<p className="text-muted-foreground mt-1 text-xs">{item.period}</p>
								</div>
							</div>

							<p className="text-muted-foreground mt-3 text-sm leading-relaxed">{item.description}</p>

							{item.skills && item.skills.length > 0 && (
								<div className="mt-4 flex flex-wrap gap-2">
									{item.skills.map((skill) => (
										<span key={skill} className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium">
											{skill}
										</span>
									))}
								</div>
							)}
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
