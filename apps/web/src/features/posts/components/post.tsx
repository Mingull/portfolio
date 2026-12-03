"use client";

import { Link } from "@/i18n/navigation";
import { useFormatDate } from "@/lib/utils";
import { postsListItemContract } from "@mingull/contracts/posts";
import { Badge } from "@mingull/ui/c/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@mingull/ui/c/card";
import Image from "next/image";
import { z } from "zod";

export function PostItem({ post }: { post: z.infer<typeof postsListItemContract> }) {
	const formatDate = useFormatDate();
	return (
		<Link href={{ pathname: "/posts/[slug]", params: { slug: post.slug } }} className="group block h-full">
			<Card className="h-full transition-shadow hover:shadow-lg">
				<CardHeader className="flex flex-row items-start justify-between gap-4">
					<div className="flex min-w-0 flex-col gap-2">
						{post.publishedAt && <CardDescription>{formatDate(post.publishedAt)}</CardDescription>}
						<CardTitle>{post.title}</CardTitle>
					</div>
					{post.image && (
						<div className="relative size-20 shrink-0 overflow-hidden rounded-lg">
							<Image
								src={post.image}
								alt=""
								className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
								fill
								sizes="80px"
								loading="lazy"
							/>
						</div>
					)}
				</CardHeader>
				<CardContent className="flex flex-col gap-4">
					<p className="text-muted-foreground line-clamp-2 text-sm">{post.summary}</p>
					<div className="flex flex-wrap gap-1">
						{post.tags.map((tag) => (
							<Badge key={tag.slug} variant="outline">
								{tag.name}
							</Badge>
						))}
					</div>
				</CardContent>
			</Card>
		</Link>
	);
}
