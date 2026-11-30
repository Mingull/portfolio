import { mysqlTable, text, varchar } from "drizzle-orm/mysql-core";
import { v7 as uuidv7 } from "uuid";
import { skills } from "./skills";

export const skillTranslations = mysqlTable("skill_translations", {
	id: varchar("id", { length: 36 })
		.primaryKey()
		.$defaultFn(() => uuidv7()),

	skillId: varchar("skill_id", { length: 36 })
		.notNull()
		.references(() => skills.id),

	locale: varchar("locale", { length: 5 }).notNull(),

	name: varchar("name", { length: 100 }).notNull(),
	summary: text("summary").notNull(),
	content: text("content").notNull(),

	ctaText: varchar("cta_text", { length: 255 }).notNull(),
	ctaLink: varchar("cta_link", { length: 255 }).notNull(),
});
