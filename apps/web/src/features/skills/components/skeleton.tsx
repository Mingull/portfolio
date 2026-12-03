import { Card } from "@mingull/ui/c/card";
import { Skeleton } from "@mingull/ui/c/skeleton";

export function SkillsSkeleton() {
	return (
		<section id="skills">
			<Skeleton className="mb-10 h-8 w-40 sm:h-9 md:h-10" />
			<ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
				{Array.from({ length: 6 }).map((_, i) => (
					<li key={i}>
						<Card className="min-h-40 gap-5 p-4">
							<Skeleton className="size-12" />
							<Skeleton className="h-5 w-24" />
							<Skeleton className="h-4 w-full" />
						</Card>
					</li>
				))}
			</ul>
		</section>
	);
}
