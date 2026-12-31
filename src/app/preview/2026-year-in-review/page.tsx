import { NewsPhoto } from "@/components/news-photo";
import { NewsStory } from "@/components/news-story";
import { buttonVariants } from "@/components/ui/button";
import { yearInReview2026Story } from "@/lib/news-2026-year-in-review";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";

const article = yearInReview2026Story;

export const metadata: Metadata = {
  title: article.title,
  description: article.excerpt,
  robots: { index: false, follow: false },
};

export default function YearInReviewPreviewPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-red-400 uppercase">
        Preview · {article.date}
      </p>
      <h1 className="font-heading mt-2 text-4xl tracking-wide text-white uppercase sm:text-5xl">
        {article.title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-400">
        {article.excerpt}
      </p>
      {article.image ? (
        <figure className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
          <NewsPhoto
            src={article.image.src}
            alt={article.image.alt}
            width={article.image.width}
            height={article.image.height}
            priority
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </figure>
      ) : null}
      {article.blocks ? <NewsStory blocks={article.blocks} /> : null}
      <Link
        href="/"
        className={cn(
          buttonVariants({ variant: "outline" }),
          "mt-10 h-10 border-white/15 px-4",
        )}
      >
        Back to Yukon Baseball
      </Link>
    </article>
  );
}
