import { Card, CardContent, CardHeader } from "@mingull/ui/c/card";
import { Skeleton } from "@mingull/ui/c/skeleton";

export default function Loading() {
	return (
		<section className="py-24">
			<div className="container max-w-3xl xl:max-w-5xl">
				<Skeleton className="mb-12 h-9 w-40" />
				<Skeleton className="mb-12 h-9 w-full sm:w-1/2" />
				<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
					{Array.from({ length: 4 }).map((_, i) => (
						<Card key={i} className="h-full">
							<CardHeader className="flex flex-row items-start justify-between gap-4">
								<div className="flex min-w-0 flex-1 flex-col gap-2">
									<Skeleton className="h-5 w-24" />
									<Skeleton className="h-6 w-3/4" />
								</div>
								<Skeleton className="size-20 shrink-0 rounded-lg" />
							</CardHeader>
							<CardContent className="flex flex-col gap-4">
								<div className="flex flex-col gap-1">
									<Skeleton className="h-4 w-full" />
									<Skeleton className="h-4 w-5/6" />
								</div>
								<div className="flex gap-1">
									<Skeleton className="h-5 w-16" />
									<Skeleton className="h-5 w-16" />
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
