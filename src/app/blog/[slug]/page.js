import { posts } from "@/data/posts";

export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogDetail({ params }) {
  const { slug } = params;

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="text-center text-red-500 mt-10">
        Artikel tidak ditemukan
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>


      <p className="text-sm text-gray-500 mb-6">
        Ditulis oleh <b>{post.author}</b> · {post.date}
      </p>

      <p className="text-gray-700">{post.content}</p>
    </div>
  );
}
