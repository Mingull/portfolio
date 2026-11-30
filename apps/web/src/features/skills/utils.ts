export const containerVariants = {
	hidden: {},
	show: {
		transition: { staggerChildren: 0.2 },
	},
};

export const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	show: { opacity: 1, y: 0 },
};

export const calculateYearsOfExperience = (years: Date): { years: number; months: number } => {
	const now = new Date();
	const diffInMonths = (now.getFullYear() - years.getFullYear()) * 12 + (now.getMonth() - years.getMonth());
	const y = Math.floor(diffInMonths / 12);
	const m = diffInMonths % 12;

	return { years: y, months: m };
};
