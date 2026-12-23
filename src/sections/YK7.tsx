import { useEffect } from 'react';
import { BookOpen, BriefcaseBusiness, Download, Facebook, FileText, Images, Mail, Radar, ShieldCheck } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { useReveal } from '@/hooks/useReveal';
import { yk7 } from '@/data/content';
import { assetPath } from '@/lib/asset';

export default function YK7() {
  const ref = useReveal<HTMLElement>();
  useEffect(() => {
    const targetId = window.location.hash.slice(1);
    if (targetId === 'yk7-podcast' || targetId === 'art-monitoring' || targetId === 'yk7-publications' || yk7.publications?.some((publication) => publication.slug === targetId)) {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }, []);
  return (
    <section id="yk7" ref={ref} className="relative py-24">
      <div className="pattern-star pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-5xl px-4 md:px-8">
        <SectionHeading
          kicker="منصة الرصد الاستراتيجي YK7"
          title="رصد وتحليل واستشراف بمنهجية بينية"
          icon={Radar}
          description={yk7.intro}
        />


        <article id="yk7-institutional-profile" className="reveal mb-10 scroll-mt-24 rounded-2xl border border-primary/40 bg-card p-6 md:p-8" dir="rtl" aria-labelledby="yk7-institutional-profile-title">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <p className="mb-2 text-sm font-bold text-primary">منصة الرصد الاستراتيجي YK7 | نوفمبر 2026</p>
              <h3 id="yk7-institutional-profile-title" className="font-display text-2xl font-bold leading-relaxed text-foreground md:text-3xl">
                الملف التعريفي المؤسسي للمنصة
              </h3>
              <p className="mt-3 max-w-3xl leading-[1.9] text-muted-foreground">
                عرض من 22 شريحة يقدم فلسفة المنصة، ونماذجها الإجرائية، ومؤلفاتها وإصداراتها، ومجالات العمل والتعاون العلمي والمؤسسي.
              </p>
            </div>
            <a
              href="/uploads/yk7-institutional-profile-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              type="application/pdf"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-primary/45 bg-primary/10 px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              aria-label="قراءة وتحميل الملف التعريفي المؤسسي لمنصة YK7 بصيغة PDF"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              قراءة وتحميل PDF
            </a>
          </div>
        </article>

        <article id="egypt-economic-development" className="reveal mb-10 scroll-mt-24 rounded-2xl border border-primary/40 bg-card p-6 md:p-8" dir="rtl" aria-labelledby="egypt-economic-development-title">
          <p className="mb-2 text-sm font-bold text-primary">مبادرة معرفية وتنموية مستقلة | ديسمبر 2026</p>
          <h3 id="egypt-economic-development-title" className="font-display text-2xl font-bold leading-relaxed text-foreground md:text-3xl">مبادرة YK7 لدعم التنافسية الاقتصادية والتنمية المصرية</h3>
          <p className="mt-3 font-bold text-foreground">المعرفة في خدمة الوطن</p>
          <p className="mt-3 max-w-3xl leading-[1.9] text-muted-foreground">مبادرة توظف الرصد الاستراتيجي والمعرفة لتحديد الفرص الاقتصادية والتصديرية الدولية ودعم الجاهزية المؤسسية والتنافسية المصرية.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/egypt-economic-development/" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary/45 bg-primary/10 px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"><BookOpen className="h-5 w-5" aria-hidden="true" /> التعريف بالمبادرة</a>
            <a href="/egypt-economic-development/YK7-EGY-001-AR.pdf" target="_blank" rel="noopener noreferrer" type="application/pdf" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-bold text-foreground transition-colors hover:border-primary hover:text-primary"><Download className="h-5 w-5" aria-hidden="true" /> وثيقة التأسيس PDF</a>
          </div>
        </article>

        <article id="yk7-podcast" className="mb-10 scroll-mt-24 rounded-2xl border border-primary/40 bg-card p-5 md:p-7" dir="rtl">
          <a href="/yk7/podcast/01/" className="group flex flex-col items-center gap-6 sm:flex-row">
            <img src="/yk7/podcast/01/cover.webp" width="1280" height="720" loading="lazy" alt="غلاف الحلقة الأولى من حوارات معرفية" className="w-full rounded-xl sm:w-2/5" />
            <div style={{ fontFamily: 'Amiri, serif' }}>
              <p className="text-lg text-primary">حوارات معرفية · الحلقة الأولى</p>
              <h3 className="my-3 text-2xl font-bold leading-relaxed">صناعة القرارات الإدارية بميزان المقاصد الشرعية</h3>
              <span className="text-lg font-bold text-primary group-hover:underline">مشاهدة الحلقة · <bdi>15:59</bdi></span>
            </div>
          </a>
        </article>

        <article id="yk7-business-case-studies" className="reveal mb-10 scroll-mt-24 rounded-2xl border border-primary/40 bg-card p-6 md:p-8" dir="rtl" aria-labelledby="yk7-business-case-studies-title">
          <p className="mb-2 text-sm font-bold text-primary">وحدة استشارات الأعمال | ديسمبر 2026</p>
          <h3 id="yk7-business-case-studies-title" className="font-display text-2xl font-bold leading-relaxed text-foreground">دراسات حالة في تطوير الأعمال والاستشارات المؤسسية</h3>
          <p className="mt-3 leading-[1.9] text-muted-foreground">سلسلة تطبيقية من واقع المؤسسات المحلية والعربية والعالمية، بالتوازي مع إعداد كتاب «تطوير الأعمال في ميزان الواقع».</p>
          <p className="mt-3 text-sm font-semibold">إعداد وتأليف: د. ياسر سيد عبد السلام قطب</p>
          <a href="/yk7-units/business-case-studies/" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary/45 bg-primary/10 px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"><BookOpen className="h-5 w-5" aria-hidden="true" /> قراءة السلسلة والدراسة الأولى</a>
        </article>

        {yk7.facebook && (
          <div className="reveal mb-8 flex justify-center">
            <a
              href={yk7.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary/45 bg-primary/10 px-6 py-2.5 text-sm font-bold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <Facebook className="h-4 w-4" />
              تابع المنصة على فيسبوك
            </a>
          </div>
        )}

        <nav aria-label="أرشيفات المنصة" className="mb-10 flex flex-wrap justify-center gap-3" dir="rtl">
          <a href="/yk7-units/" className="inline-flex min-h-11 items-center rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
            وحدات المنصة وخدماتها
          </a>
          <a href="#yk7-magazines" className="inline-flex min-h-11 items-center rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
            أعداد مجلة YK7
          </a>
          <a href="#yk7-publications" className="inline-flex min-h-11 items-center rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
            كتب وإصدارات المنصة
          </a>
          <a href="#qadaya-articles" className="inline-flex min-h-11 items-center rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
            مقالات صحيفة قضايا
          </a>
          <a href="#posters-quotes" className="inline-flex min-h-11 items-center rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
            الكلمات والبوسترات
          </a>
        </nav>

        <article id="art-monitoring" className="mb-10 scroll-mt-24 rounded-2xl border border-primary/40 bg-card p-6 md:p-8" dir="rtl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <img loading="lazy" width={160} height={200} className="w-40 rounded-lg" src="/yk7/art-monitoring/anbar-almawt/poster.jpg" alt="ملصق قراءة مسلسل عنبر الموت" />
            <div>
              <h3 className="font-display text-2xl font-bold text-foreground">وحدة رصد الأعمال الفنية</h3>
              <p className="my-3 leading-loose">عنبر الموت… انتصر المحامي، فهل انتصرت العدالة؟</p>
              <div className="flex flex-wrap gap-5 text-primary">
                <a className="font-bold underline" href="/yk7/art-monitoring/anbar-almawt/">قراءة المقال</a>
                <a className="underline" href="/yk7/art-monitoring/">القراءات والتحليلات الفنية</a>
              </div>
            </div>
          </div>
        </article>

        <article id="career-support-summary" className="mb-10 scroll-mt-24 rounded-2xl border border-primary/40 bg-card p-6 md:p-8" aria-labelledby="career-support-summary-title">
          <div className="mb-4 flex items-center gap-3 text-primary">
            <BriefcaseBusiness className="h-6 w-6 shrink-0" aria-hidden="true" />
            <p className="text-sm font-bold">وحدة استشارات الأعمال | YK7</p>
          </div>
          <h3 id="career-support-summary-title" className="font-display text-2xl font-bold leading-relaxed text-foreground md:text-3xl">
            الدعم المهني وتطوير المسار الوظيفي
          </h3>
          <p className="mt-4 max-w-3xl leading-[1.9] text-muted-foreground">
            مراجعة السيرة الذاتية والملف المهني، وتحديد الفرص المناسبة، والاستعداد للمقابلات، وتنظيم التقديم والمتابعة وفق خطة واضحة. يُحدَّد إرسال الطلبات ومشاركة المرفقات بتفويض صريح من صاحبها، ويظل قرار التوظيف للجهة المستقبِلة.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/yk7-units/#career-support" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-primary/45 bg-primary/10 px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
              تفاصيل الخدمة ونطاق التفويض
            </a>
            <a href="mailto:career.support@dryasserkotb.com" className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary">
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="break-all" dir="ltr">career.support@dryasserkotb.com</span>
            </a>
          </div>
        </article>

        <div className="flex flex-col gap-5">
          {yk7.documents.map((doc, i) => (
            <div
              key={`${doc.type}-${doc.title}`}
              className="reveal card-glow flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-start sm:gap-5 md:p-7"
              style={{ transitionDelay: `${(i % 4) * 70}ms` }}
            >
              <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary/10 text-primary sm:flex">
                <FileText className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-primary/35 bg-primary/10 px-3 py-0.5 text-xs font-bold text-primary">
                    {doc.type}
                  </span>
                  {doc.date && (
                    <span className="rounded-full border border-border bg-background/60 px-3 py-0.5 text-xs font-semibold text-muted-foreground">
                      {doc.date}
                    </span>
                  )}
                </div>
                <h3 className="mb-2 font-bold leading-relaxed text-foreground md:text-lg">{doc.title}</h3>
              </div>
              {doc.file && (
                <a
                  href={assetPath('uploads', doc.file)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-primary/45 bg-primary/10 px-4 py-2.5 text-sm font-bold text-primary transition-all hover:bg-primary hover:text-primary-foreground sm:self-center"
                >
                  <Download className="h-4 w-4" />
                  PDF
                </a>
              )}
            </div>
          ))}
        </div>

        {((yk7.units && yk7.units.length > 0) || (yk7.posters && yk7.posters.length > 0) || (yk7.publications && yk7.publications.length > 0)) && (
          <div className="reveal mt-16 mb-8">
            <h3 className="font-display text-2xl font-bold leading-relaxed text-foreground md:text-3xl">
              وحدات وأقسام وإصدارات منصة الرصد الاستراتيجي | YK7
            </h3>
          </div>
        )}

        {yk7.units && yk7.units.length > 0 && (
          <div className="reveal" id="yk7-units">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/35 bg-primary/10 text-primary">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h4 className="font-display text-xl font-bold text-foreground">الوحدات المتخصصة</h4>
            </div>
            <div className="space-y-5">
              {yk7.units.map((unit) => (
                <article
                  key={unit.title}
                  className="card-glow grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]"
                >
                  <a
                    href={assetPath('posters', unit.poster)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center bg-background/60 p-5"
                    aria-label={`عرض الملصق التعريفي: ${unit.title}`}
                  >
                    <img
                      src={assetPath('posters', unit.poster)}
                      alt={`ملصق ${unit.title} — منصة YK7`}
                      className="mx-auto h-auto max-h-[470px] w-auto max-w-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <div className="flex flex-col justify-center gap-4 p-6 md:p-8">
                    <h5 className="font-display text-2xl font-bold text-primary">{unit.title}</h5>
                    <p className="text-sm leading-[1.9] text-foreground/85">{unit.description}</p>
                    <dl className="grid gap-3 text-sm leading-relaxed">
                      <div><dt className="font-bold text-foreground">إشراف الوحدة</dt><dd className="mt-1 text-muted-foreground">{unit.lead}</dd></div>
                      <div><dt className="font-bold text-foreground">المشروع</dt><dd className="mt-1 text-muted-foreground">{unit.project}</dd></div>
                      <div><dt className="font-bold text-foreground">فريق العمل والإعداد</dt><dd className="mt-1 text-muted-foreground">{unit.team}</dd></div>
                      <div><dt className="font-bold text-foreground">الإشراف العام</dt><dd className="mt-1 text-muted-foreground">{unit.supervisor}</dd></div>
                    </dl>
                    {unit.url && (
                      <a href={unit.url} className="inline-flex min-h-11 items-center justify-center self-start rounded-lg border border-primary/45 bg-primary/10 px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                        تفاصيل الوحدة وأعمالها
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {yk7.posters && yk7.posters.length > 0 && (
          <div className="reveal mt-14" id="posters-quotes" dir="rtl">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/35 bg-primary/10 text-primary">
                <Images className="h-5 w-5" />
              </span>
              <h4 className="font-display text-xl font-bold text-foreground">الكلمات والبوسترات — أعمال منصة YK7</h4>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {yk7.posters.map((poster) => (
                <article
                  key={poster.file}
                  className="card-glow overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <a href={assetPath('posters', poster.file)}
                    target="_blank" rel="noopener noreferrer"
                    aria-label={`عرض البوستر بالحجم الكامل: ${poster.title}`}>
                    <img
                      src={assetPath('posters', poster.file)}
                      alt={poster.title}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full bg-background object-contain"
                    />
                  </a>
                  <div className="p-4" dir="rtl">
                    <h4 className="font-bold leading-relaxed text-foreground">{poster.title}</h4>
                    {poster.desc && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{poster.desc}</p>}
                    {poster.url && (
                      <a href={poster.url}
                        className="mt-3 inline-flex min-h-10 items-center rounded-lg border border-primary/35 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground">
                        قراءة العمل المرتبط
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {yk7.publications && yk7.publications.length > 0 && (
          <div className="reveal mt-14" id="yk7-publications">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/35 bg-primary/10 text-primary">
                <BookOpen className="h-5 w-5" />
              </span>
              <h4 className="font-display text-xl font-bold text-foreground">إصدارات المنصة</h4>
            </div>
            <div className="space-y-4">
              {yk7.publications.map((publication) => (
                <article id={publication.slug} key={publication.title} className="card-glow scroll-mt-24 rounded-2xl border border-border bg-card p-5 sm:p-6 md:p-7">
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-bold text-primary">
                    <span className="rounded-full border border-primary/35 bg-primary/10 px-3 py-1">{publication.type}</span>
                    <span className="rounded-full border border-border px-3 py-1 text-muted-foreground">{publication.year}</span>
                  </div>
                  <h5 className="font-display text-xl font-bold leading-relaxed text-foreground">{publication.title}</h5>
                  {publication.note && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{publication.note}</p>}
                  <p className="mt-4 text-sm leading-[1.9] text-foreground/85">{publication.team}</p>
                  <p className="text-sm leading-[1.9] text-foreground/85">{publication.supervisor}</p>
                  {publication.editions && publication.editions.length > 0 && (
                    <div className="mt-6 grid gap-6 lg:grid-cols-2">
                      {publication.editions.map((edition) => {
                        const isArabic = edition.language === 'ar';
                        const fileUrl = assetPath('uploads', edition.file);
                        const isPaid = typeof publication.ebookPriceUSD === 'number' && publication.ebookPriceUSD > 0;
                        const price = publication.ebookPriceUSD?.toFixed(2);
                        const orderSubject = isArabic ? `طلب النسخة العربية الإلكترونية — ${publication.title}` : `English ebook order — ${edition.title}`;
                        const orderBody = isArabic ? `أرغب في طلب النسخة العربية الإلكترونية من الكتاب بسعر ${price} دولار أمريكي.\nيرجى تزويدي بطريقة الدفع واستلام النسخة.\n\nالاسم:\n` : `I would like to order the English ebook for USD ${price}.\nPlease provide payment and delivery details.\n\nName:\n`;
                        const orderUrl = `mailto:${publication.orderEmail ?? 'office@dryasserkotb.com'}?subject=${encodeURIComponent(orderSubject)}&body=${encodeURIComponent(orderBody)}`;
                        return (
                          <div key={edition.language} lang={edition.language} dir={isArabic ? 'rtl' : 'ltr'}
                            className="min-w-0 overflow-hidden rounded-xl border border-border bg-background/60">
                            <a href={fileUrl} target="_blank" rel="noopener noreferrer"
                              aria-label={isPaid ? (isArabic ? 'معاينة مقتطف من النسخة العربية' : 'Preview an excerpt from the English ebook') : (isArabic ? 'قراءة النسخة العربية الكاملة من كتاب الأمن السيبراني' : 'Read the complete English edition of Cybersecurity in Construction and Engineering')}
                              className="flex items-center justify-center bg-black/70 p-4">
                              <img src={assetPath('uploads', edition.cover)}
                                alt={isArabic ? 'غلاف النسخة العربية من كتاب الأمن السيبراني في بيئة المقاولات والهندسة' : 'English cover of Cybersecurity in Construction and Engineering'}
                                width={896} height={1120} loading="lazy" decoding="async"
                                className="h-auto max-h-96 w-auto max-w-full object-contain" />
                            </a>
                            <div className="flex flex-col gap-3 p-4 sm:p-5">
                              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                                <span className="rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-primary">
                                  {isPaid ? (isArabic ? 'النسخة العربية الإلكترونية' : 'English ebook') : (isArabic ? 'النسخة العربية الكاملة' : 'Complete English edition')}
                                </span>
                                <span className="text-muted-foreground">{edition.pages} {isArabic ? 'صفحة للكتاب' : 'book pages'}{!isPaid && <> · <span dir="ltr">{edition.sizeLabel}</span></>}</span>
                              </div>
                              <h6 className="text-lg font-bold leading-relaxed text-foreground">{edition.title}</h6>
                              {edition.subtitle && <p className="text-sm font-semibold leading-relaxed text-primary">{edition.subtitle}</p>}
                              <p className="text-sm leading-[1.9] text-foreground/85">{edition.summary}</p>
                              {edition.audience && <p className="text-sm leading-[1.9] text-muted-foreground">{edition.audience}</p>}
                              {edition.quote && <blockquote className="border-s-2 border-primary/60 ps-3 text-sm font-semibold leading-[1.9] text-foreground">{edition.quote}</blockquote>}
                              {isPaid && (
                                <>
                                  <p className="text-lg font-bold text-primary">{isArabic ? `السعر: ${price} دولار أمريكي للنسخة الإلكترونية` : `Price: USD ${price} per ebook`}</p>
                                  <p className="text-sm leading-relaxed text-muted-foreground">{isArabic ? `المعاينة مقتطف من ${edition.previewPages} صفحات. لطلب النسخة الكاملة وتفاصيل الدفع والاستلام، تواصل عبر البريد.` : `The preview contains ${edition.previewPages} pages. Email to request the full ebook and payment and delivery details.`}</p>
                                </>
                              )}
                              <div className="mt-1 flex flex-wrap gap-3">
                                <a href={fileUrl} target="_blank" rel="noopener noreferrer"
                                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary/45 bg-primary/10 px-4 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                                  {isPaid ? (isArabic ? `معاينة ${edition.previewPages} صفحات` : `Preview ${edition.previewPages} pages`) : (isArabic ? 'قراءة النسخة العربية' : 'Read English edition')}
                                </a>
                                {isPaid ? (
                                  <a href={orderUrl} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:brightness-110">
                                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    {isArabic ? 'طلب النسخة الإلكترونية' : 'Request the ebook'}
                                  </a>
                                ) : (
                                  <a href={fileUrl} download className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-bold text-foreground transition-colors hover:border-primary hover:text-primary">
                                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    {isArabic ? 'تحميل PDF العربي' : 'Download English PDF'}
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {publication.file && (
                    <a href={assetPath('uploads', publication.file)} target="_blank" rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-bold text-primary">
                      <Download className="h-4 w-4" /> قراءة الإصدار
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}


      </div>
    </section>
  );
}
