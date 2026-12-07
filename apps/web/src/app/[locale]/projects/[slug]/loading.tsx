import { useTranslations } from "next-intl";

export default function Loading() {
	const t = useTranslations("common");

	return (
		<div className="container max-w-3xl px-4 pt-24 pb-16 md:px-6 md:pt-32 md:pb-24">
			<p className="text-muted-foreground">{t("loading")}</p>
		</div>
	);
}
