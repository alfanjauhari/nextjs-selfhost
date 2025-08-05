import type { Post } from "@/app/api/posts/route";
import { db } from "@/database";

export const revalidate = 3600;

export async function generateStaticParams() {
	const posts = await db<Post[]>`SELECT slug FROM posts`;

	return posts.map((post) => ({
		slug: post.slug,
	}));
}

export default async function PostPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const posts = await db<Post[]>`
    SELECT * FROM posts WHERE slug = ${slug}
  `;
	const post = posts[0];

	return (
		<div className="p-4">
			<div className="border p-4 rounded">
				<h1 className="text-2xl font-bold">{post.title}</h1>
				<p className="text-gray-600">{post.content}</p>
				<div className="text-sm text-gray-400">
					{new Date(post.created_at).toLocaleString()} -{" "}
					{new Date(post.updated_at).toLocaleString()}
				</div>
			</div>
		</div>
	);
}
