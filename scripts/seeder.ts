import fs from "node:fs/promises";
import postgres from "postgres";
import "dotenv/config";

async function main() {
	const db = postgres(process.env.DATABASE_URL || "");

	try {
		const files = await fs.readdir("src/database/seeders");

		for (const file of files) {
			if (file.endsWith(".sql")) {
				await db.file(`src/database/seeders/${file}`);

				console.log(`Seeder ${file} executed successfully.`);
			}
		}
	} catch (error) {
		console.error("Error executing seeder:", error);
	} finally {
		await db.end();
	}
}

main();
