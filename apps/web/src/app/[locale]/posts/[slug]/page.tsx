import MDXContent from "@/components/mdx-content";
import { getPostBySlug } from "@/features/posts/actions/get-post-by-slug";
import { formatDate } from "@/lib/utils.server";
import { Button } from "@mingull/ui/c/button";
import { Separator } from "@mingull/ui/c/separator";
import { Typography } from "@mingull/ui/c/typography";
import { ArrowLeftIcon } from "lucide-react";
import { Locale } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Balancer from "react-wrap-balancer";
import PostsLoading from "./_loading";

// export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale: string }> }) {
// const { locale } = await params;
// const t = await getTranslations({ locale, namespace: "Metadata" });

// return {
// 	title: t("title"),
// };
// }

export default function Post({ params }: PageProps<"/[locale]/posts/[slug]">) {
	return (
		<Suspense fallback={<PostsLoading />}>
			<PostContent params={params} />
		</Suspense>
	);
}

async function PostContent({ params }: Pick<PageProps<"/[locale]/posts/[slug]">, "params">) {
	const { slug, locale } = await params;
	const post = await getPostBySlug(locale as Locale, slug);

	if (!post) notFound();

	const { title, image, author, publishedAt, body } = post;

	const isScheduled = !publishedAt || new Date(publishedAt).getTime() > Date.now();

	if (isScheduled) {
		return (
			<section className="container max-w-3xl px-4 pt-24 pb-16 md:px-6 md:pt-32 md:pb-24">
				<BackLink />
				<div className="mt-8 space-y-4">
					<Typography.H1>
						<Balancer>{publishedAt && isScheduled ? "This post is scheduled for publication." : "This post has not been published."}</Balancer>
					</Typography.H1>
					<Typography.Lead>{publishedAt && isScheduled ? `${author} / ${formatDate(publishedAt)}` : "Please check back later."}</Typography.Lead>
				</div>
			</section>
		);
	}

	return (
		<section className="container max-w-3xl px-4 pt-20 pb-16 md:px-6 md:pt-24 md:pb-24 xl:max-w-5xl">
			<BackLink />
			{image && (
				<div className="relative mb-6 aspect-square h-96 w-full overflow-hidden rounded-2xl shadow-md xl:aspect-video xl:h-auto">
					<Image src={image} alt={title || ""} className="object-cover" fill sizes="(max-width: 768px) 100vw, 50vw" priority />
				</div>
			)}
			<header className="mb-8 space-y-3">
				<Typography.H1>
					<Balancer>{title}</Balancer>
				</Typography.H1>
				<Typography.Lead>
					<Balancer>
						{author} / {formatDate(publishedAt)}
					</Balancer>
				</Typography.Lead>
				<Separator />
			</header>
			<main className="prose prose-neutral dark:prose-invert prose-sm sm:prose-base max-w-none">
				<Suspense
					fallback={
						<section className="container max-w-3xl px-4 pt-24 pb-16 md:px-6 md:pt-32 md:pb-24">
							<BackLink />
							<div className="mt-8 space-y-4">
								<Typography.H1>
									<Balancer>Loading...</Balancer>
								</Typography.H1>
								<Typography.Lead>
									<Balancer>Loading...</Balancer>
								</Typography.Lead>
							</div>
						</section>
					}
				>
					<MDXContent source={body} />
				</Suspense>
			</main>
			{/* <footer className="mt-16"><NewsletterForm /></footer> */}
		</section>
	);
}

function BackLink() {
	return (
		<Link href="/posts" passHref>
			<Button variant="ghost" size="sm" className="mb-6">
				<ArrowLeftIcon className="mr-2 size-4" />
				Back to posts
			</Button>
		</Link>
	);
}
