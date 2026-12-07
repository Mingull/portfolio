"use client";

import { skillContract } from "@mingull/contracts/skills";
import { useTranslations } from "next-intl";
import { z } from "zod";
import { Skill } from "./skill";

export function SkillList({ skills }: { skills: z.infer<typeof skillContract>[] }) {
	const t = useTranslations("nav.skills");

	return (
		<section id="skills">
			<h2 className="mb-10 text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">{t("title")}</h2>
			<ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
				{skills.map((skill) => (
					<Skill key={skill.skill.id} {...skill} />
				))}
			</ul>
		</section>
	);
}
