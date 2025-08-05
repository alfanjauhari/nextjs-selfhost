import type { Post } from "@/app/api/posts/route";
import { db } from "@/database";

export const revalidate = 3600;

export default async function PostsPage() {
	const posts = await db<Post[]>`
    SELECT * FROM posts ORDER BY created_at DESC LIMIT 100
  `;

	return (
		<div className="flex gap-4 flex-col">
			{posts.map((post) => (
				<div key={post.id} className="border p-4 rounded">
					<h2 className="text-xl font-bold">{post.title}</h2>
					<p className="text-gray-600">{post.content}</p>
					<div className="text-sm text-gray-400">
						{post.created_at.toLocaleString()} -{" "}
						{post.updated_at.toLocaleString()}
					</div>
				</div>
			))}
		</div>
	);
}
