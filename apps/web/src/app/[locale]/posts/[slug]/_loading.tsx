// app/posts/page.tsx
import { Link } from "@/i18n/navigation";
import { Button } from "@mingull/ui/c/button";
import { Typography } from "@mingull/ui/c/typography";
import { ArrowLeftIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import Balancer from "react-wrap-balancer";

export default function PostsLoading() {
	const t = useTranslations("common");
	const postsT = useTranslations("nav.posts");

	return (
		<section className="container max-w-3xl px-4 pt-24 pb-16 md:px-6 md:pt-32 md:pb-24">
			<BackLink label={postsT("back")} />
			<div className="mt-8 space-y-4">
				<Typography.H1>
					<Balancer>{t("loading")}</Balancer>
				</Typography.H1>
				<Typography.Lead>
					<Balancer>{t("loading")}</Balancer>
				</Typography.Lead>
			</div>
		</section>
	);
}

function BackLink({ label }: { label: string }) {
	return (
		<Button asChild variant="ghost" size="sm" className="mb-6">
			<Link href="/posts">
				<ArrowLeftIcon data-icon="inline-start" />
				{label}
			</Link>
		</Button>
	);
}
