import postgres from "postgres";

console.log("DB_URL", process.env.DATABASE_URL);

export const db = postgres(process.env.DATABASE_URL || "");
