import { datetime, int, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { v7 as uuidv7 } from "uuid";

export const skills = mysqlTable("skills", {
	id: varchar("id", { length: 36 })
		.primaryKey()
		.$defaultFn(() => uuidv7()),

	defaultLocale: varchar("default_locale", { length: 5 }).notNull(),
	version: varchar("version", { length: 20 }).notNull(),
	icon: varchar("icon", { length: 100 }).notNull(),

	experienceValue: int("experience_value").notNull().default(0),
	experienceYears: datetime("experience_years").notNull().defaultNow(), // Using decimal for experienceYears to allow for half years (e.g., 2.5 years). The $type<number>() is used to ensure that the TypeScript type is number, even though it's stored as a decimal/string in the database.

	createdAt: datetime("created_at").notNull(),
	updatedAt: datetime("updated_at").notNull(),
});
