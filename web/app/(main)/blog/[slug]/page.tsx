import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getPost } from "@/lib/data";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props) {
  const p = getPost(params.slug);
  return { title: p?.title ?? "Artículo" };
}

export default function BlogArticuloPage({ params }: Props) {
  const post = getPost(params.slug);
  if (!post) notFound();

  return (
    <article data-reveal className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs font-bold uppercase text-brand">{post.tag}</p>
      <h1 className="mt-2 font-display text-4xl text-ink">{post.title}</h1>
      <time className="mt-2 block text-sm text-ink/50">{post.date}</time>
      <p className="mt-8 text-lg text-ink/80">{post.excerpt}</p>
      <div className="mt-6 space-y-4 text-ink/75">
        <p>{post.body}</p>
        <p className="text-sm text-ink/55">
          (Contenido extendido: enlazar desde el panel administrativo cuando integres CMS o base de datos.)
        </p>
      </div>
      <p className="mt-10">
        <Link href="/blog" className="text-sm font-semibold text-brand hover:underline">
          ← Volver al blog
        </Link>
      </p>
    </article>
  );
}
