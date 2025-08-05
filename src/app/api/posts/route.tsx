import { revalidatePath } from "next/cache";
import type { NextRequest } from "next/server";
import zod from "zod";
import { db } from "@/database";

export interface Post {
	id: number;
	title: string;
	slug: string;
	content: string;
	created_at: Date;
	updated_at: Date;
}

export async function POST(req: NextRequest) {
	const body = await req.json();

	const postSchema = zod.object({
		title: zod.string().min(1, "Title is required"),
		slug: zod.string().min(1, "Slug is required"),
		content: zod.string().min(1, "Content is required"),
	});

	try {
		const data = postSchema.parse(body);

		const result = await db<{ id: number }[]>`
    INSERT INTO posts (title, slug, content) VALUES (${data.title}, ${data.slug}, ${data.content}) RETURNING id`;

		revalidatePath("/posts");

		return Response.json(
			{
				message: "Post created successfully",
				postId: result[0].id,
			},
			{
				status: 201,
			},
		);
	} catch (error) {
		return Response.json(
			{
				error: "Failed to create post",
				details: error instanceof Error ? error.message : "Unknown error",
			},
			{
				status: 500,
			},
		);
	}
}
