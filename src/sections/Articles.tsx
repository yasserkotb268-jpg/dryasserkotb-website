import { Download, Newspaper } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { useReveal } from '@/hooks/useReveal';
import { articles } from '@/data/content';
import { assetPath } from '@/lib/asset';

export default function Articles() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="articles" ref={ref} className="py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading
          kicker="المقالات"
          title="مقالات فكرية وتحليلات استراتيجية"
          icon={Newspaper}
          description="عناوين من الأعمال الفكرية والتحليلية؛ تُتاح القراءة والتحميل للأعمال التي استوفت المراجعة والإخراج المعتمد."
        />

        <div className="mb-6 flex justify-center">
          <a href="/en/articles/" lang="en" dir="ltr" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">English Articles</a>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {articles.map((a, i) => {
            const isEnglish = a.language === 'en';
            const isPublished = a.publicationStatus === 'published';
            const pdfUrl = isPublished && a.file ? assetPath('articles', a.file) : undefined;
            const readingUrl = isPublished ? (a.url || pdfUrl) : undefined;

            return (
              <article
                key={a.title}
                lang={a.language || 'ar'}
                dir={isEnglish ? 'ltr' : 'rtl'}
                className="card-glow reveal flex min-w-0 flex-col gap-4 rounded-xl border border-border bg-card p-5 sm:p-6"
                style={{ transitionDelay: `${(i % 2) * 60}ms` }}
              >
                {isPublished && a.image && readingUrl && (
                  <a href={readingUrl} aria-label={`قراءة مقال ${a.title}`} className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                    <img
                      src={a.image}
                      alt={`بوستر مقال ${a.title}`}
                      width={1122}
                      height={1402}
                      loading="lazy"
                      className="mx-auto h-auto max-h-80 max-w-full rounded-lg object-contain"
                    />
                  </a>
                )}
                <div className={`w-full min-w-0 ${isEnglish ? 'text-left' : 'text-right'}`}>
                  <h3 className="mb-2 break-words font-display text-xl font-bold leading-relaxed text-foreground">
                    {a.title}
                  </h3>
                  {isPublished && (
                    <p className="break-words text-sm leading-7 text-muted-foreground">
                      {a.field}
                    </p>
                  )}
                </div>

                {readingUrl && (
                  <div className="mt-auto flex w-full flex-wrap items-center gap-2 border-t border-border/60 pt-4">
                    <a
                      href={readingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={isEnglish ? `Read article: ${a.title}` : `قراءة مقال ${a.title}`}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-primary/40 bg-primary/10 px-3.5 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex-none"
                    >
                      {isEnglish ? 'Read article' : 'قراءة المقال'}
                      <Newspaper className="h-4 w-4" aria-hidden="true" />
                    </a>
                    {pdfUrl && (
                      <a
                        href={pdfUrl}
                        download
                        aria-label={isEnglish ? `Download article PDF: ${a.title}` : `تحميل نسخة PDF من مقال ${a.title}`}
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-primary/40 px-3.5 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex-none"
                      >
                        {isEnglish ? 'Download PDF' : 'تحميل PDF'}
                        <Download className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
