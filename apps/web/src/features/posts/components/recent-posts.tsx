import { getPosts } from "@/features/posts/actions/get-posts";
import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { PostItem } from "./post";

export async function RecentPosts() {
	const locale = await getLocale();
	const t = await getTranslations("nav.posts");
	const { posts } = await getPosts(locale, 4);

	const isEmpty = posts.length === 0;

	return (
		<section id="posts">
			<div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
				<h2 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">{t("recent")}</h2>
				<div className="text-center">
					<Link
						href="/posts"
						className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm font-medium underline decoration-1 underline-offset-4 transition-colors"
					>
						<span>
							{t("view-all")} <span aria-hidden="true">→</span>
						</span>
					</Link>
				</div>
			</div>

			{isEmpty ?
				<p className="text-muted-foreground text-center">{t("no-recent-posts")}</p>
			:	<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
					{posts.map((post) => (
						<PostItem key={post.slug} post={post} />
					))}
				</div>
			}
		</section>
	);
}
