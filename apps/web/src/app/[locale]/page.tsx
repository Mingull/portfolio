import { Hero } from "@/components/hero-section";
import { ExperienceTimeline } from "@/features/experience/components";
import { RecentPosts } from "@/features/posts/components/recent-posts";
import { PostsSkeleton } from "@/features/posts/components/skeleton";
import RecentProjects from "@/features/projects/components/recent-projects";
import { ProjectsSkeleton } from "@/features/projects/components/skeleton";
import { SkillsSkeleton } from "@/features/skills/components/skeleton";
import { Skills } from "@/features/skills/components/skills";
import { Suspense } from "react";

export default async function Home() {
	return (
		<div className="container mx-auto flex max-w-2xl flex-col gap-16 px-8 pb-16 md:max-w-5xl md:gap-20">
			<Hero />
			<Suspense fallback={<SkillsSkeleton />}>
				<Skills />
			</Suspense>

			{/* <Suspense fallback={<div>Loading experience...</div>}>
				<ExperienceTimeline />
			</Suspense> */}

			<Suspense fallback={<ProjectsSkeleton />}>
				<RecentProjects />
			</Suspense>

			<Suspense fallback={<PostsSkeleton />}>
				<RecentPosts />
			</Suspense>
		</div>
	);
}
