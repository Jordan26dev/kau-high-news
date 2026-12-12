import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import ArticleBody from "@/components/ArticleBody";
import ArticleMeta from "@/components/ArticleMeta";
import { getPublishedArticle, listPublishedArticles } from "@/lib/articleRepository";
import { sanitySocialImageUrl } from "@/lib/sanityImage";
import type { Article } from "@/types/article";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://kau-high-news.vercel.app");

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const article = await getPublishedArticle(slug);
    if (!article) return { title: "Story not found | Kau High News" };

    const title = article.seoTitle || article.title;
    const description = (article.seoDescription || article.summary).slice(0, 200);
    const socialImage = article.socialImage || article.image;
    const socialImageAlt = article.socialImage
      ? article.socialImageAlt || article.title
      : article.imageAlt || article.title;
    const image = socialImage ? sanitySocialImageUrl(socialImage, socialImageAlt) : undefined;
    const url = new URL(`/news/${article.slug}`, siteOrigin);

    return {
      title,
      description,
      alternates: { canonical: url },
      openGraph: {
        type: "article",
        siteName: "Kau High News",
        title,
        description,
        url,
        publishedTime: article.publishedAtISO,
        images: image ? [image] : undefined,
      },
      twitter: {
        card: image ? "summary_large_image" : "summary",
        title,
        description,
        images: image ? [image.url] : undefined,
      },
    };
  } catch (error) {
    console.error("Unable to load social metadata for story.", error);
    return { title: "Kau High News" };
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  let publishedArticles: Article[];

  try {
    publishedArticles = await listPublishedArticles();
  } catch (error) {
    console.error("Unable to load public story.", error);
    return (
      <main className="mx-auto max-w-5xl px-6 py-16">
        <p role="alert" className="border border-red-200 bg-red-50 p-5 text-sm text-red-800">
          This story is temporarily unavailable. Please try again soon.
        </p>
      </main>
    );
  }

  const articleIndex = publishedArticles.findIndex((item) => item.slug === slug);
  if (articleIndex < 0) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-16">
        <div className="border-y-2 border-[#5b1212] bg-white p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-800">Kau High News</p>
          <h1 className="mt-3 font-serif text-3xl font-bold text-[#3b0a0a]">Story not found</h1>
          <Link href="/" className="mt-5 inline-block font-semibold text-[#7f1919] underline underline-offset-4">Back to the front page</Link>
        </div>
      </main>
    );
  }

  const article = publishedArticles[articleIndex];
  const previousArticle = publishedArticles[articleIndex + 1] ?? null;
  const nextArticle = publishedArticles[articleIndex - 1] ?? null;
  const relatedArticles = publishedArticles
    .filter((item) =>
      item.slug !== article.slug &&
      item.slug !== previousArticle?.slug &&
      item.slug !== nextArticle?.slug &&
      item.category === article.category
    )
    .slice(0, 3);

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
      <article className="min-w-0 overflow-hidden border-y-2 border-[#5b1212] bg-white">
        {article.image ? (
          <figure>
            <div className="relative h-64 w-full bg-slate-100 sm:h-[28rem]">
              <Image src={article.image} alt={article.imageAlt || article.title} fill sizes="100vw" className="object-cover" />
            </div>
            {article.imageCaption ? <figcaption className="px-6 pt-3 text-sm text-slate-500 sm:px-10">{article.imageCaption}</figcaption> : null}
          </figure>
        ) : null}

        <div className="p-6 sm:p-10">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Link href={`/categories/${encodeURIComponent(article.category)}`} className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7f1919] hover:underline">
              {article.category}
            </Link>
            <span className="text-slate-400" aria-hidden="true">•</span>
            <p className="text-sm text-slate-600">{article.date}</p>
          </div>
          <h1 className="font-serif text-4xl font-bold leading-tight text-[#3b0a0a] sm:text-5xl">{article.title}</h1>
          {article.subtitle ? <p className="mt-4 text-xl leading-8 text-slate-700">{article.subtitle}</p> : null}
          <ArticleMeta
            author={article.author}
            authorSlug={article.authorProfileSlug}
            date={article.date}
            readingTime={article.readingTime}
            title={article.title}
            slug={article.slug}
          />

          {article.tags.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {article.tags.map((tag) => <span key={tag} className="border border-[#e7ded1] bg-[#fffdf7] px-3 py-1 text-sm text-slate-700">#{tag}</span>)}
            </div>
          ) : null}

          {article.summary ? (
            <div className="mt-8 border-y border-[#d9c7ae] bg-[#fffdf7] p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800">The story</p>
              <p className="mt-2 text-lg leading-7 text-slate-700">{article.summary}</p>
            </div>
          ) : null}

          <ArticleBody content={article.content} storyBlocks={article.storyBlocks} />
        </div>
      </article>

      {previousArticle || nextArticle || relatedArticles.length > 0 ? (
        <aside aria-label="More stories" className="self-start lg:sticky lg:top-6">
          {previousArticle || nextArticle ? (
            <nav aria-label="Browse older and newer stories" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {previousArticle ? (
                <Link href={`/news/${previousArticle.slug}`} className="block border-t-2 border-[#5b1212] bg-white p-5 hover:bg-[#fffdf7]">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Older story</p>
                  <h2 className="mt-2 font-serif text-lg font-bold leading-snug text-[#3b0a0a]">{previousArticle.title}</h2>
                </Link>
              ) : null}
              {nextArticle ? (
                <Link href={`/news/${nextArticle.slug}`} className="block border-t-2 border-[#5b1212] bg-white p-5 hover:bg-[#fffdf7]">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Newer story</p>
                  <h2 className="mt-2 font-serif text-lg font-bold leading-snug text-[#3b0a0a]">{nextArticle.title}</h2>
                </Link>
              ) : null}
            </nav>
          ) : null}

          {relatedArticles.length > 0 ? (
            <section className="mt-6 border-t-2 border-[#5b1212] bg-white p-5">
              <h2 className="font-serif text-xl font-bold text-[#3b0a0a]">More like this</h2>
              <ul className="mt-3 divide-y divide-[#e7ded1]">
                {relatedArticles.map((relatedArticle) => (
                  <li key={relatedArticle.slug} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7f1919]">{relatedArticle.category}</p>
                    <Link href={`/news/${relatedArticle.slug}`} className="mt-1 inline-block font-serif font-bold leading-snug text-[#3b0a0a] hover:underline">
                      {relatedArticle.title}
                    </Link>
                    <p className="mt-1 text-sm leading-5 text-slate-600">{relatedArticle.summary}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </aside>
      ) : null}
    </main>
  );
}
