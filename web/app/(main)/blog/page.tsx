import Link from "next/link";
import { blogPosts } from "@/lib/data";

export const metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <div data-reveal className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl text-ink md:text-5xl">Blog</h1>
      <p className="mt-3 max-w-2xl text-ink/75">Artículos para SEO y posicionamiento: costos, tendencias, materiales y consejos.</p>
      <ul className="mt-10 space-y-6">
        {blogPosts.map((post) => (
          <li key={post.slug} className="rounded-2xl border border-brand/10 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase text-brand">{post.tag}</p>
            <h2 className="mt-1 text-2xl font-bold text-ink">
              <Link href={`/blog/${post.slug}`} className="hover:text-brand">
                {post.title}
              </Link>
            </h2>
            <p className="mt-1 text-sm text-ink/50">{post.date}</p>
            <p className="mt-2 text-ink/75">{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`} className="mt-3 inline-block text-sm font-semibold text-brand hover:underline">
              Leer más →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
