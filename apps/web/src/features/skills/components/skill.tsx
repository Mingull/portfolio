"use client";

import { skillContract } from "@mingull/contracts/skills";
import { Button } from "@mingull/ui/c/button";
import { Card } from "@mingull/ui/c/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@mingull/ui/c/dialog";
import { cn } from "@mingull/ui/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { z } from "zod";
import { useAsyncIcon } from "../hooks/use-async-icon";
import { calculateYearsOfExperience } from "../utils";

export function Skill(skill: z.infer<typeof skillContract>) {
	const { ActiveIcon } = useAsyncIcon(skill.skill.icon);
	const t = useTranslations("nav.skills");
	const commonT = useTranslations("common");
	const iconClassName = cn(skill.skill.icon?.toLowerCase().startsWith("nextjs") && "text-foreground");

	return (
		<li>
			<Dialog>
				<Card className="hover:ring-primary/50 h-full p-0 transition-all hover:shadow-lg motion-safe:hover:-translate-y-1">
					<DialogTrigger asChild>
						<Button variant="ghost" className="h-full min-h-40 w-full flex-col items-start justify-between gap-5 p-4 text-left whitespace-normal">
							<span className="flex w-full items-start justify-between gap-2">
								{ActiveIcon && <ActiveIcon aria-hidden="true" className={cn("size-12", iconClassName)} />}
								<ArrowUpRight aria-hidden="true" data-icon="inline-end" />
							</span>
							<span className="flex flex-col gap-1">
								<span className="text-base font-semibold">{skill.translation.name}</span>
								<span className="text-muted-foreground line-clamp-2 text-sm font-normal">{skill.translation.summary}</span>
							</span>
						</Button>
					</DialogTrigger>
				</Card>
				<DialogContent closeLabel={commonT("close")} className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
					<DialogHeader>
						{ActiveIcon && <ActiveIcon aria-hidden="true" className={cn("mb-2 size-16", iconClassName)} />}
						<DialogTitle>{skill.translation.name}</DialogTitle>
						<DialogDescription>{skill.translation.summary}</DialogDescription>
					</DialogHeader>
					<div className="text-muted-foreground flex flex-col gap-1 text-sm">
						<p>{t.rich("version", { version: skill.skill.version, strong: (chunks) => <strong>{chunks}</strong> })}</p>
						<p>{t.rich("experience", { ...calculateYearsOfExperience(skill.skill.experienceYears), strong: (chunks) => <strong>{chunks}</strong> })}</p>
					</div>
					<p className="text-sm leading-relaxed">{skill.translation.content}</p>
					<Button asChild className="w-fit">
						<a href={skill.translation.ctaLink} target="_blank" rel="noopener noreferrer">
							{skill.translation.ctaText}
							<ArrowUpRight data-icon="inline-end" />
						</a>
					</Button>
				</DialogContent>
			</Dialog>
		</li>
	);
}
