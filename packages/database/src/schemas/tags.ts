import { mysqlTable, uniqueIndex, varchar } from "drizzle-orm/mysql-core";
import { v7 as uuidv7 } from "uuid";

export const tags = mysqlTable(
	"tags",
	{
		id: varchar("id", { length: 36 })
			.primaryKey()
			.$defaultFn(() => uuidv7()),
		name: varchar("name", { length: 100 }).notNull(), // for display purposes
		slug: varchar("slug", { length: 100 }).notNull(), // for URL and lookups
	},
	(table) => [uniqueIndex("tag_slug_idx").on(table.slug)],
);
