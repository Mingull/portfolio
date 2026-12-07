"use client";

import { Link } from "@/i18n/navigation";
import { useFormatDate } from "@/lib/utils";
import { projectListItemContract } from "@mingull/contracts/projects";
import { AspectRatio } from "@mingull/ui/c/aspect-ratio";
import { Badge } from "@mingull/ui/c/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@mingull/ui/c/card";
import Image from "next/image";
import { z } from "zod";

export function ProjectItem({ project }: { project: z.infer<typeof projectListItemContract> }) {
	const formatDate = useFormatDate();

	return (
		<Link href={{ pathname: "/projects/[slug]", params: { slug: project.slug } }} className="group block h-full">
			<Card className="h-full transition-shadow hover:shadow-lg">
				{project.image ?
					<CardContent>
						<AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg">
							<Image
								src={project.image}
								alt=""
								fill
								sizes="(max-width: 640px) 100vw, 50vw"
								className="object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-105"
								loading="lazy"
							/>
						</AspectRatio>
					</CardContent>
				:	null}
				<CardHeader>
					<CardTitle>{project.title}</CardTitle>
					{project.publishedAt && <CardDescription>{formatDate(project.publishedAt)}</CardDescription>}
				</CardHeader>
				<CardContent className="flex flex-col gap-4">
					<p className="text-muted-foreground line-clamp-2 text-sm">{project.summary}</p>
					<div className="flex flex-wrap gap-1">
						{project.tags?.map((tag) => (
							<Badge key={tag.slug} variant="secondary">
								{tag.name}
							</Badge>
						))}
					</div>
				</CardContent>
			</Card>
		</Link>
	);
}
