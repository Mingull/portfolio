"use client";
import authorImage from "@/../public/images/authors/niels.jpg" with { type: "image/jpeg" };
import { useTypewriter } from "@mingull/ui/hooks/use-typewriter";
import { motion as m } from "motion/react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import Balancer from "react-wrap-balancer";

export function Hero() {
	const t = useTranslations("hero");
	const typedText = useTypewriter(["Niels", "Mingull"], 100, 2500);
	const container = {
		hidden: {},
		show: {
			transition: {
				staggerChildren: 0.1,
			},
		},
	};

	const fadeInItem = {
		hidden: { opacity: 0, y: 20 },
		show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
	};

	return (
		<m.section
			variants={container}
			initial="hidden"
			whileInView="show"
			viewport={{ once: true, amount: 0.1 }}
			className="grid w-full grid-cols-1 gap-6 pt-28 text-center sm:pt-32 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-x-12 md:pt-36 md:text-left"
			aria-label="Hero sectie Niels Plug"
		>
			<m.div variants={fadeInItem} className="min-w-0 md:col-start-1 md:row-start-1">
				<h1 className="font-serif text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
					{t("title")}{" "}
					<span className="text-primary inline-block">
						{typedText}
						<span className="animate-pulse">|</span>
					</span>
				</h1>
			</m.div>

			<m.div variants={fadeInItem} className="w-full md:col-start-2 md:row-span-3 md:row-start-1">
				<div className="border-primary relative mx-auto size-48 overflow-hidden rounded-2xl border shadow-lg sm:size-52 md:size-56 lg:size-64">
					<Image
						src={authorImage}
						alt="Portretfoto van Niels Plug"
						fill
						sizes="(max-width: 639px) 192px, (max-width: 767px) 208px, (max-width: 1023px) 224px, 256px"
						className="object-cover object-[center_35%] grayscale transition-all duration-500 hover:grayscale-0 md:object-center"
						priority
					/>
				</div>
			</m.div>

			<m.p variants={fadeInItem} className="text-muted-foreground max-w-xl text-base leading-relaxed sm:text-lg md:col-start-1 md:row-start-2">
				<Balancer>{t("summary")}</Balancer>
			</m.p>

			<m.div variants={fadeInItem} className="md:col-start-1 md:row-start-3">
				<Link href="#projects" className="bg-primary hover:bg-primary/90 inline-block rounded-lg px-6 py-2.5 text-sm font-semibold text-white shadow-md transition">
					{t("cta")}
				</Link>
			</m.div>
		</m.section>
	);
}
