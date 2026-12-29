import { MonitorPlay } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

export default function MediaAppearances() {
  return (
    <section id="media-appearances" className="relative bg-card/40 py-24" dir="rtl">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading
          kicker="الأرشيف الإعلامي"
          title="الذكاء الاصطناعي ومستقبل الإنسان"
          icon={MonitorPlay}
          description="د. ياسر قطب في حوار مع الإعلامية هند قطب — برنامج هي الحكاية، قناة الحدث اليوم (2023)."
        />
        <div className="grid items-start gap-6 md:grid-cols-2">
          <article className="card-glow rounded-2xl border border-border bg-card p-5 md:p-7">
            <h3 className="mb-3 font-display text-xl font-bold text-foreground">كيف نجعل الذكاء الاصطناعي يعمل لأجلنا؟</h3>
            <p className="mb-5 text-sm leading-relaxed text-muted-foreground">مقتطف من اللقاء التلفزيوني، أعيد تقديمه ضمن الأرشيف الإعلامي في 14 ديسمبر 2026.</p>
            <iframe
              src="https://www.tiktok.com/player/v1/7719173717514849543"
              title="مقتطف من حوار د. ياسر قطب مع الإعلامية هند قطب"
              className="mx-auto aspect-[9/16] w-full max-w-[340px] rounded-xl border border-border bg-black"
              loading="lazy"
              allow="fullscreen"
              allowFullScreen
            />
            <a href="https://www.tiktok.com/@dryasserkotb/video/7719173717514849543" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg border border-primary/40 px-4 py-2 text-sm font-bold text-primary hover:bg-primary/10">مشاهدة المقطع على تيك توك</a>
          </article>
          <article className="card-glow rounded-2xl border border-border bg-card p-5 md:p-7">
            <h3 className="mb-3 font-display text-xl font-bold text-foreground">اللقاء التلفزيوني في أرشيف قناة الحدث اليوم</h3>
            <p className="mb-5 text-sm leading-relaxed text-muted-foreground">التسجيل المنشور على القناة بتاريخ 20 أغسطس 2023، حول أدوار الذكاء الاصطناعي.</p>
            <iframe
              src="https://www.youtube-nocookie.com/embed/wtTx5K1yPS4"
              title="أرشيف قناة الحدث اليوم — أدوار الذكاء الاصطناعي"
              className="aspect-video w-full rounded-xl border border-border bg-black"
              loading="lazy"
              allow="fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
            />
            <a href="https://www.youtube.com/watch?v=wtTx5K1yPS4" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg border border-primary/40 px-4 py-2 text-sm font-bold text-primary hover:bg-primary/10">مشاهدة التسجيل المنشور على يوتيوب</a>
            <div className="mt-6 border-t border-border pt-5">
              <h4 className="font-display text-lg font-bold text-foreground">من حوكمة الخوارزميات إلى حوكمة الوعي</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">قراءة فكرية مكمّلة للحوار — لماذا لا يكفي ضبط الآلة دون ترشيد الإنسان؟</p>
              <a href="/articles/algorithm-governance-awareness-yk7-2026/" className="mt-4 inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">قراءة المقال</a>
              <a href="https://institueaa.com/algorithms/" target="_blank" rel="noopener noreferrer" className="mt-3 block text-sm text-primary underline underline-offset-4">النسخة المنشورة بالمعهد العربي للاعتماد</a>
            </div>
          </article>
        </div>
        <div className="mt-12">
          <h3 className="mb-3 font-display text-2xl font-bold text-foreground">مقتطفات من اللقاء الإعلامي</h3>
          <p className="mb-6 text-sm leading-relaxed text-muted-foreground">مختارات من التسجيل الأصلي بصوت المتحدثين، مع التصميم المعتمد بخط Amiri. العبارات التحريرية المضافة إلى المقاطع مستمدة من كتابات المؤلف اللاحقة، وليست تفريغًا حرفيًا للحوار.</p>
          <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { id: 'HaqwitujVPw', duration: '59 ثانية', title: 'الذكاء الاصطناعي ومستقبل الإنسان — مقتطف من اللقاء' },
              { id: 'mWLAhfY9Lek', duration: 'دقيقة و8 ثوانٍ', title: 'الذكاء الاصطناعي — مقتطف من الأرشيف الإعلامي' },
            ].map((clip) => (
              <article key={clip.id} className="card-glow rounded-2xl border border-border bg-card p-5">
                <h4 className="mb-2 font-display text-lg font-bold leading-relaxed text-foreground">{clip.title}</h4>
                <p className="mb-4 text-sm text-muted-foreground">{clip.duration}</p>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${clip.id}`}
                  title={clip.title}
                  className="mx-auto aspect-[9/16] w-full max-w-[340px] rounded-xl border border-border bg-black"
                  loading="lazy"
                  allow="fullscreen; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
                <a href={`https://www.youtube.com/watch?v=${clip.id}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg border border-primary/40 px-4 py-2 text-sm font-bold text-primary hover:bg-primary/10">مشاهدة المقطع</a>
              </article>
            ))}
            <article className="card-glow rounded-2xl border border-border bg-card p-5">
              <h4 className="mb-2 font-display text-lg font-bold leading-relaxed text-foreground">الذكاء الاصطناعي ومستقبل الإنسان — المقتطف الرابع</h4>
              <p className="mb-4 text-sm text-muted-foreground">دقيقة و2 ثانية</p>
              <iframe
                src="https://www.tiktok.com/player/v1/7719934650965101831"
                title="الذكاء الاصطناعي ومستقبل الإنسان — المقتطف الرابع"
                className="mx-auto aspect-[9/16] w-full max-w-[340px] rounded-xl border border-border bg-black"
                loading="lazy"
                allow="fullscreen"
                allowFullScreen
              />
              <a href="https://www.tiktok.com/@dryasserkotb/video/7719934650965101831" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg border border-primary/40 px-4 py-2 text-sm font-bold text-primary hover:bg-primary/10">مشاهدة المقطع</a>
            </article>
            <article className="card-glow rounded-2xl border border-border bg-card p-5">
              <h4 className="mb-2 font-display text-lg font-bold leading-relaxed text-foreground">الذكاء الاصطناعي ومستقبل الإنسان — المقتطف الخامس</h4>
              <p className="mb-4 text-sm text-muted-foreground">دقيقة و13 ثانية</p>
              <iframe
                src="https://www.tiktok.com/player/v1/7720304146078878977"
                title="الذكاء الاصطناعي ومستقبل الإنسان — المقتطف الخامس"
                className="mx-auto aspect-[9/16] w-full max-w-[340px] rounded-xl border border-border bg-black"
                loading="lazy"
                allow="fullscreen"
                allowFullScreen
              />
              <a href="https://www.tiktok.com/@dryasserkotb/video/7720304146078878977" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg border border-primary/40 px-4 py-2 text-sm font-bold text-primary hover:bg-primary/10">مشاهدة المقطع</a>
            </article>
            <article className="card-glow rounded-2xl border border-border bg-card p-5">
              <h4 className="mb-2 font-display text-lg font-bold leading-relaxed text-foreground">الذكاء الاصطناعي ومستقبل الإنسان — المقتطف السادس</h4>
              <p className="mb-4 text-sm text-muted-foreground">دقيقة و3 ثوانٍ</p>
              <iframe
                src="https://www.tiktok.com/player/v1/7720676273672015124"
                title="الذكاء الاصطناعي ومستقبل الإنسان — المقتطف السادس"
                className="mx-auto aspect-[9/16] w-full max-w-[340px] rounded-xl border border-border bg-black"
                loading="lazy"
                allow="fullscreen"
                allowFullScreen
              />
              <a href="https://www.tiktok.com/@dryasserkotb/video/7720676273672015124" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg border border-primary/40 px-4 py-2 text-sm font-bold text-primary hover:bg-primary/10">مشاهدة المقطع</a>
            </article>
            <article className="card-glow rounded-2xl border border-border bg-card p-5">
              <h4 className="mb-2 font-display text-lg font-bold leading-relaxed text-foreground">الذكاء الاصطناعي ومستقبل الإنسان — المقتطف السابع</h4>
              <p className="mb-4 text-sm text-muted-foreground">59 ثانية</p>
              <iframe
                src="https://www.tiktok.com/player/v1/7721046588721810709"
                title="الذكاء الاصطناعي ومستقبل الإنسان — المقتطف السابع"
                className="mx-auto aspect-[9/16] w-full max-w-[340px] rounded-xl border border-border bg-black"
                loading="lazy"
                allow="fullscreen"
                allowFullScreen
              />
              <a href="https://www.tiktok.com/@dryasserkotb/video/7721046588721810709" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg border border-primary/40 px-4 py-2 text-sm font-bold text-primary hover:bg-primary/10">مشاهدة المقطع</a>
            </article>
            <article className="card-glow rounded-2xl border border-border bg-card p-5">
              <h4 className="mb-2 font-display text-lg font-bold leading-relaxed text-foreground">الذكاء الاصطناعي ومستقبل الإنسان — المقتطف الثامن</h4>
              <p className="mb-4 text-sm text-muted-foreground">دقيقة وثانيتان</p>
              <iframe
                src="https://www.youtube-nocookie.com/embed/25sr4qIvIzE"
                title="الذكاء الاصطناعي ومستقبل الإنسان — المقتطف الثامن"
                className="mx-auto aspect-[9/16] w-full max-w-[340px] rounded-xl border border-border bg-black"
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
              />
              <a href="https://www.youtube.com/shorts/25sr4qIvIzE" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg border border-primary/40 px-4 py-2 text-sm font-bold text-primary hover:bg-primary/10">مشاهدة المقطع</a>
            </article>
            <article className="card-glow rounded-2xl border border-border bg-card p-5">
              <h4 className="mb-2 font-display text-lg font-bold leading-relaxed text-foreground">الذكاء الاصطناعي ومستقبل الإنسان — المقتطف العاشر</h4>
              <p className="mb-4 text-sm text-muted-foreground">دقيقة و8 ثوانٍ</p>
              <iframe
                src="https://www.youtube-nocookie.com/embed/J92UrdomhyA"
                title="الذكاء الاصطناعي ومستقبل الإنسان — المقتطف العاشر"
                className="mx-auto aspect-[9/16] w-full max-w-[340px] rounded-xl border border-border bg-black"
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
              />
              <a href="https://www.youtube.com/shorts/J92UrdomhyA" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg border border-primary/40 px-4 py-2 text-sm font-bold text-primary hover:bg-primary/10">مشاهدة المقطع</a>
            </article>
          </div>
          <blockquote className="mt-8 rounded-xl border-r-4 border-primary bg-card p-5">
            <p className="font-display text-xl font-bold leading-relaxed text-foreground">الوعي المتزن + التقنية المنضبطة = تقدم إنساني مستدام.</p>
            <p className="mt-2 text-sm text-muted-foreground">د. ياسر قطب — من مقال «من حوكمة الخوارزميات إلى حوكمة الوعي» (2026)، قراءة مكمّلة للقاء.</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
