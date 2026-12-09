import "dotenv/config";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { relations } from "./relations";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
	throw new Error("DATABASE_URL is not set");
}

const pool = mysql.createPool({
	uri: databaseUrl,
	enableKeepAlive: true,
	allowPublicKeyRetrieval: true,
	charset: "utf8mb4",
	supportBigNumbers: true,
	bigNumberStrings: true,
});

export const db = drizzle({
	client: pool,
	relations,
	logger: process.env.NODE_ENV === "development",
});

export type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];
export type DBLike = typeof db | Transaction;
