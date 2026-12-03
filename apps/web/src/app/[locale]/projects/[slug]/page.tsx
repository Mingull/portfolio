import MDXContent from "@/components/mdx-content";
import { getProjectBySlug } from "@/features/projects/actions/get-project-by-slug";
import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/utils.server";
import { GitHubIcon } from "@mingull/icons";
import { Button } from "@mingull/ui/c/button";
import { Separator } from "@mingull/ui/c/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@mingull/ui/c/tooltip";
import { Typography } from "@mingull/ui/c/typography";
import { ArrowLeftIcon, ArrowUpRightIcon } from "lucide-react";
import { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import Balancer from "react-wrap-balancer";

export default async function Project({ params }: { params: Promise<{ slug: string; locale: Locale }> }) {
	const { slug, locale } = await params;
	const project = await getProjectBySlug(locale, slug);

	if (!project) notFound();

	const { title, image, author, publishedAt, body, liveUrl, repoUrl } = project;
	const t = await getTranslations({ locale, namespace: "nav.projects" });

	const isScheduled = !publishedAt || new Date(publishedAt).getTime() > new Date().getTime();

	if (isScheduled) {
		return (
			<section className="container max-w-3xl px-4 py-24 md:px-6">
				<BackLink label={t("back")} />
				<div className="mt-8 space-y-4">
					<Typography.H1>
						<Balancer>{publishedAt && isScheduled ? "This project is scheduled for publication." : "This project has not been published."}</Balancer>
					</Typography.H1>
					<Typography.Lead>{publishedAt && isScheduled ? `${author} / ${await formatDate(publishedAt)}` : "Please check back later."}</Typography.Lead>
				</div>
			</section>
		);
	}

	return (
		<section className="py-16 md:py-24">
			<div className="container max-w-3xl px-4 md:px-6 xl:max-w-4xl">
				<BackLink label={t("back")} />

				{image && (
					<div className="border-border relative mt-8 mb-8 h-96 w-full overflow-hidden rounded-lg border">
						<Image src={image} alt={title || ""} className="object-cover" fill priority />
					</div>
				)}

				<header className="flex flex-col gap-2">
					<div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
						<Typography.H1>
							<Balancer>{title}</Balancer>
						</Typography.H1>
						{(liveUrl || repoUrl) && (
							<div className="flex shrink-0 items-center gap-2">
								{liveUrl && (
									<Button asChild>
										<a href={liveUrl} target="_blank" rel="noopener noreferrer">
											{t("live-link")} <ArrowUpRightIcon data-icon="inline-end" />
										</a>
									</Button>
								)}
								{repoUrl && (
									<TooltipProvider>
										<Tooltip>
											<TooltipTrigger asChild>
												<Button asChild variant="outline" size="icon">
													<a href={repoUrl} target="_blank" rel="noopener noreferrer" aria-label={t("repo-link")}>
														<GitHubIcon className="text-foreground" />
													</a>
												</Button>
											</TooltipTrigger>
											<TooltipContent>{t("repo-link")}</TooltipContent>
										</Tooltip>
									</TooltipProvider>
								)}
							</div>
						)}
					</div>
					<p className="text-muted-foreground text-sm">
						{author} / <time dateTime={new Date(publishedAt).toISOString()}>{await formatDate(publishedAt)}</time>
					</p>
				</header>

				<Separator className="mt-3 mb-9 md:mt-6 md:mb-12" />

				<main className="prose dark:prose-invert max-w-none">
					<MDXContent source={body} />
				</main>
			</div>
		</section>
	);
}

function BackLink({ label }: { label: string }) {
	return (
		<Button asChild variant="ghost" size="sm" className="mb-4">
			<Link href="/projects">
				<ArrowLeftIcon data-icon="inline-start" />
				{label}
			</Link>
		</Button>
	);
}
