import { reset } from "drizzle-seed";
import { v7 as uuid } from "uuid";
import { CONTENT_TYPES } from ".";
import { db, DBLike } from "./client";
import * as schema from "./schemas";

const TAG_IDS = {
	javascript: uuid(),
	typescript: uuid(),
	react: uuid(),
	nextjs: uuid(),
	nodejs: uuid(),
	drizzle: uuid(),
} as const;

const CONTENT_IDS = {
	postDrizzle: uuid(),
	postServerActions: uuid(),
	projectPortfolio: uuid(),
	projectMCUTracker: uuid(),
} as const;

const SKILL_IDS = {
	typescript: uuid(),
	nextjs: uuid(),
	nodejs: uuid(),
	drizzle: uuid(),
} as const;

function logStep(message: string) {
	console.log(`[seed] ${message}`);
}

async function main() {
	logStep("Starting database seeding...");
	const { tags, content, contentTypes, contentTags, contentStatuses, contentTranslations, skills, skillTranslations } = schema;
	logStep("Resetting database...");
	await reset(db, schema);

	logStep("Seeding tags...");
	await seedTags(db, tags);

	logStep("Seeding content types...");
	await seedContentTypes(db, contentTypes);

	logStep("Seeding content statuses...");
	await seedContentStatuses(db, contentStatuses);

	logStep("Seeding content...");
	await seedContent(db, content);

	logStep("Seeding content translations...");
	await seedContentTranslations(db, contentTranslations);

	logStep("Seeding content tags...");
	await seedContentTags(db, contentTags);

	logStep("Seeding skills...");
	await seedSkills(db, skills);

	logStep("Seeding skill translations...");
	await seedSkillTranslations(db, skillTranslations);
}

async function seedTags(db: DBLike, tags: typeof schema.tags) {
	await db.insert(tags).values([
		{ id: TAG_IDS.javascript, name: "JavaScript", slug: "javascript" },
		{ id: TAG_IDS.typescript, name: "TypeScript", slug: "typescript" },
		{ id: TAG_IDS.react, name: "React", slug: "react" },
		{ id: TAG_IDS.nextjs, name: "Next.js", slug: "nextjs" },
		{ id: TAG_IDS.nodejs, name: "Node.js", slug: "nodejs" },
		{ id: TAG_IDS.drizzle, name: "Drizzle ORM", slug: "drizzle" },
	]);
}

async function seedContentTypes(db: DBLike, contentTypes: typeof schema.contentTypes) {
	await db.insert(contentTypes).values([
		{ key: CONTENT_TYPES.POST, label: "Post" },
		{ key: CONTENT_TYPES.PROJECT, label: "Project" },
	]);
}

async function seedContentStatuses(db: DBLike, contentStatuses: typeof schema.contentStatuses) {
	await db.insert(contentStatuses).values([
		{ key: "DRAFT", label: "Draft" },
		{ key: "PUBLISHED", label: "Published" },
		{ key: "ARCHIVED", label: "Archived" },
	]);
}

async function seedContent(db: DBLike, content: typeof schema.content) {
	await db.insert(content).values([
		{
			id: CONTENT_IDS.postDrizzle,
			typeKey: CONTENT_TYPES.POST,
			statusKey: "PUBLISHED",
			author: "Mingull",
			defaultLocale: "en",
			image: "/images/posts/drizzle-zod.jpg",
			readingTime: 8,
			featured: true,
			publishedAt: new Date("2025-11-18T09:00:00Z"),
		},
		{
			id: CONTENT_IDS.postServerActions,
			typeKey: CONTENT_TYPES.POST,
			statusKey: "PUBLISHED",
			author: "Mingull",
			defaultLocale: "en",
			image: "/images/posts/server-actions.jpg",
			readingTime: 6,
			featured: false,
			publishedAt: new Date("2026-01-12T10:30:00Z"),
		},
		{
			id: CONTENT_IDS.projectPortfolio,
			typeKey: CONTENT_TYPES.PROJECT,
			statusKey: "PUBLISHED",
			author: "Mingull",
			defaultLocale: "en",
			image: "/images/projects/ecommerce-store.jpg",
			featured: true,
			repoUrl: "https://github.com/mingull/mingull-portfolio",
			liveUrl: "https://mingull.nl",
			year: 2026,
			publishedAt: new Date("2026-02-03T14:00:00Z"),
		},
		{
			id: CONTENT_IDS.projectMCUTracker,
			typeKey: CONTENT_TYPES.PROJECT,
			statusKey: "PUBLISHED",
			author: "Mingull",
			defaultLocale: "en",
			image: "/images/projects/mcu-tracker.jpg",
			featured: true,
			repoUrl: "https://github.com/mingull/mcu-tracker",
			liveUrl: "https://mcu.mingull.nl",
			year: 2026,
			publishedAt: new Date("2026-03-01T12:00:00Z"),
		},
	]);
}

async function seedContentTranslations(db: DBLike, contentTranslations: typeof schema.contentTranslations) {
	await db.insert(contentTranslations).values([
		{
			id: uuid(),
			contentId: CONTENT_IDS.postDrizzle,
			locale: "en",
			slug: "drizzle-zod-date-handling",
			title: "Drizzle + Zod: Handle Date Fields Correctly",
			summary: "How to keep date fields type-safe from database to frontend contracts.",
			body: "In this post we map database timestamps into Date objects before schema validation, so API contracts remain stable and predictable.",
			seoTitle: "Drizzle Zod Date Handling",
			seoDescription: "Practical guide for handling timestamp fields with Drizzle and Zod.",
		},
		{
			id: uuid(),
			contentId: CONTENT_IDS.postDrizzle,
			locale: "nl",
			slug: "drizzle-zod-datumverwerking",
			title: "Drizzle + Zod: Datumvelden Correct Verwerken",
			summary: "Zo houd je datumvelden type-veilig van database tot frontend contracten.",
			body: "In dit artikel zetten we database timestamps om naar Date-objecten voor validatie, zodat API-contracten consistent blijven.",
			seoTitle: "Drizzle Zod Datumverwerking",
			seoDescription: "Praktische gids voor timestampvelden met Drizzle en Zod.",
		},
		{
			id: uuid(),
			contentId: CONTENT_IDS.postServerActions,
			locale: "en",
			slug: "nextjs-server-actions-patterns",
			title: "Practical Next.js Server Actions Patterns",
			summary: "Patterns for validation, error handling, and type-safe responses.",
			body: "Server Actions work best when validation and transport contracts are explicit. This article shares production-ready patterns.",
			seoTitle: "Next.js Server Actions Patterns",
			seoDescription: "Real-world Server Actions patterns for reliable Next.js apps.",
		},
		{
			id: uuid(),
			contentId: CONTENT_IDS.postServerActions,
			locale: "nl",
			slug: "nextjs-server-actions-patronen",
			title: "Praktische Patronen voor Next.js Server Actions",
			summary: "Patronen voor validatie, foutafhandeling en type-veilige responses.",
			body: "Server Actions werken het best met duidelijke validatie en contracten. Dit artikel laat productiepatronen zien.",
			seoTitle: "Next.js Server Actions Patronen",
			seoDescription: "Praktische Server Actions patronen voor betrouwbare Next.js apps.",
		},
		{
			id: uuid(),
			contentId: CONTENT_IDS.projectPortfolio,
			locale: "en",
			slug: "mingull-portfolio-platform",
			title: "Mingull Portfolio Platform",
			summary: "A multilingual portfolio built with a shared contracts-first architecture.",
			body: `## Project Overview

This project combines Next.js, Drizzle, and a monorepo contract package to keep API and frontend types synchronized.

## Contracts-First Example

\`\`\`typescript packages/contracts/posts.ts highlight="11"
export const PostContract = z.object({
	id: z.string().uuid(),
	title: z.string(),
	slug: z.string(),
	content: z.string(),
-	isPublished: z.boolean(),
+	publishedAt: z.date(),
	tags: z.array(z.string()),
});

export type Post = z.infer<typeof PostContract>;
\`\`\`

This setup keeps API and frontend types aligned across the monorepo.

why this is useful:
- **Type Safety**: Ensures that the API and frontend are always in sync, reducing runtime errors.
- **Developer Experience**: Provides autocompletion and type checking in both API and UI code.
- **Scalability**: As the project grows, maintaining a single source of truth for data contracts prevents drift and inconsistencies.`,
			seoTitle: "Mingull Portfolio Project",
			seoDescription: "Case study of a multilingual portfolio architecture.",
		},
		{
			id: uuid(),
			contentId: CONTENT_IDS.projectPortfolio,
			locale: "nl",
			slug: "mingull-portfolio-platform",
			title: "Mingull Portfolio Platform",
			summary: "Een meertalig portfolio met een gedeelde contracts-first architectuur.",
			body: `## Projectoverzicht

Dit project combineert Next.js, Drizzle en een monorepo met contracten om API- en frontend-types synchroon te houden.

## Contracts-First Voorbeeld

\`\`\`typescript packages/contracts/posts.ts highlight="11"
export const PostContract = z.object({
	id: z.string().uuid(),
	title: z.string(),
	slug: z.string(),
	content: z.string(),
-	isPublished: z.boolean(),
+	publishedAt: z.date(),
	tags: z.array(z.string()),
});

export type Post = z.infer<typeof PostContract>;
\`\`\`

Deze aanpak houdt API- en frontend-types in de hele monorepo synchroon.

waarom dit nuttig is:
- **Typeveiligheid**: Zorgt ervoor dat de API en frontend altijd in sync zijn, wat runtime-fouten vermindert.
- **Developer Experience**: Biedt autocompletion en type checking in zowel API- als UI-code.
- **Schaalbaarheid**: Naarmate het project groeit, voorkomt het onderhouden van een enkele bron van waarheid voor datacontracten drift en inconsistenties.`,
			seoTitle: "Mingull Portfolio Project",
			seoDescription: "Case study van een meertalige portfolio architectuur.",
		},
		{
			id: uuid(),
			contentId: CONTENT_IDS.projectMCUTracker,
			locale: "en",
			slug: "mcu-tracker",
			title: "MCU Tracker",
			summary: "A project to track MCU releases.",
			body: `## Project Overview

This project helps track MCU releases and related information.`,
			seoTitle: "MCU Tracker Project",
			seoDescription: "Case study of the MCU Tracker project.",
		},
		{
			id: uuid(),
			contentId: CONTENT_IDS.projectMCUTracker,
			locale: "nl",
			slug: "mcu-tracker",
			title: "MCU Tracker",
			summary: "Een project om MCU-releases bij te houden.",
			body: `## Projectoverzicht

Dit project helpt bij het bijhouden van MCU-releases en gerelateerde informatie.`,
			seoTitle: "MCU Tracker Project",
			seoDescription: "Case study van het MCU Tracker project.",
		},
	]);
}

async function seedContentTags(db: DBLike, contentTags: typeof schema.contentTags) {
	await db.insert(contentTags).values([
		{ contentId: CONTENT_IDS.postDrizzle, tagId: TAG_IDS.typescript },
		{ contentId: CONTENT_IDS.postDrizzle, tagId: TAG_IDS.drizzle },
		{ contentId: CONTENT_IDS.postServerActions, tagId: TAG_IDS.nextjs },
		{ contentId: CONTENT_IDS.postServerActions, tagId: TAG_IDS.react },
		{ contentId: CONTENT_IDS.projectPortfolio, tagId: TAG_IDS.typescript },
		{ contentId: CONTENT_IDS.projectPortfolio, tagId: TAG_IDS.nodejs },
	]);
}

async function seedSkills(db: DBLike, skills: typeof schema.skills) {
	await db.insert(skills).values([
		{
			id: SKILL_IDS.typescript,
			defaultLocale: "en",
			version: "5.x",
			icon: "typescript",
			experienceValue: 9,
			experienceYears: new Date("2019-01-01T00:00:00Z"), // Starting point for experience calculation. The actual years of experience will be calculated based on the current date in the application logic.
			createdAt: new Date("2020-06-01T00:00:00Z"),
			updatedAt: new Date(),
		},
		{
			id: SKILL_IDS.nextjs,
			defaultLocale: "en",
			version: "15.x",
			icon: "nextjs",
			experienceValue: 8,
			experienceYears: new Date("2020-03-01T00:00:00Z"),
			createdAt: new Date("2021-02-01T00:00:00Z"),
			updatedAt: new Date(),
		},
		{
			id: SKILL_IDS.nodejs,
			defaultLocale: "en",
			version: "20.x",
			icon: "nodejs",
			experienceValue: 7,
			experienceYears: new Date("2018-01-01T00:00:00Z"),
			createdAt: new Date("2019-01-01T00:00:00Z"),
			updatedAt: new Date(),
		},
		{
			id: SKILL_IDS.drizzle,
			defaultLocale: "en",
			version: "1.x",
			icon: "drizzle",
			experienceValue: 6,
			experienceYears: new Date("2021-01-01T00:00:00Z"),
			createdAt: new Date("2021-06-01T00:00:00Z"),
			updatedAt: new Date(),
		},
	]);
}

async function seedSkillTranslations(db: DBLike, skillTranslations: typeof schema.skillTranslations) {
	await db.insert(skillTranslations).values([
		{
			id: uuid(),
			skillId: SKILL_IDS.typescript,
			locale: "en",
			name: "TypeScript",
			summary: "Strong typing for scalable frontend and backend applications.",
			content: "Used daily in monorepo projects to enforce safe contracts across API and UI.",
			ctaText: "View TypeScript Projects",
			ctaLink: "/en/projects?tag=typescript",
		},
		{
			id: uuid(),
			skillId: SKILL_IDS.typescript,
			locale: "nl",
			name: "TypeScript",
			summary: "Sterke typing voor schaalbare frontend- en backendapplicaties.",
			content: "Dagelijks gebruikt in monorepo-projecten om veilige contracten tussen API en UI af te dwingen.",
			ctaText: "Bekijk TypeScript Projecten",
			ctaLink: "/nl/projects?tag=typescript",
		},
		{
			id: uuid(),
			skillId: SKILL_IDS.nextjs,
			locale: "en",
			name: "Next.js",
			summary: "Full-stack React framework for modern production websites.",
			content: "Built multilingual websites with server components, server actions, and SEO-focused rendering.",
			ctaText: "Explore Next.js Work",
			ctaLink: "/en/projects?tag=nextjs",
		},
		{
			id: uuid(),
			skillId: SKILL_IDS.nextjs,
			locale: "nl",
			name: "Next.js",
			summary: "Full-stack React framework voor moderne productiewebsites.",
			content: "Meertalige websites gebouwd met server components, server actions en SEO-gerichte rendering.",
			ctaText: "Bekijk Next.js Werk",
			ctaLink: "/nl/projects?tag=nextjs",
		},
		{
			id: uuid(),
			skillId: SKILL_IDS.nodejs,
			locale: "en",
			name: "Node.js",
			summary: "JavaScript runtime for building scalable backend applications.",
			content: "Used for server-side development and API creation in various projects.",
			ctaText: "Explore Node.js Work",
			ctaLink: "/en/projects?tag=nodejs",
		},
		{
			id: uuid(),
			skillId: SKILL_IDS.nodejs,
			locale: "nl",
			name: "Node.js",
			summary: "JavaScript-runtime voor het bouwen van schaalbare backendapplicaties.",
			content: "Gebruikt voor server-side ontwikkeling en API-creatie in verschillende projecten.",
			ctaText: "Bekijk Node.js Werk",
			ctaLink: "/nl/projects?tag=nodejs",
		},
		{
			id: uuid(),
			skillId: SKILL_IDS.drizzle,
			locale: "en",
			name: "Drizzle",
			summary: "Type-safe ORM for SQL databases in TypeScript.",
			content: "Used for building and managing database schemas with type safety.",
			ctaText: "Explore Drizzle Work",
			ctaLink: "/en/projects?tag=drizzle",
		},
		{
			id: uuid(),
			skillId: SKILL_IDS.drizzle,
			locale: "nl",
			name: "Drizzle",
			summary: "Type-safe ORM voor SQL-databases in TypeScript.",
			content: "Gebruikt voor het bouwen en beheren van databaseschema's met typeveiligheid.",
			ctaText: "Bekijk Drizzle Werk",
			ctaLink: "/nl/projects?tag=drizzle",
		},
	]);
}

// Run the seeding script
try {
	await main();
	logStep("Database seeding completed.");
	process.exit(0);
} catch (error) {
	console.error("Error occurred while seeding the database:", error);
	// Indicate failure without forcing an immediate hard exit
	process.exit(1);
}
