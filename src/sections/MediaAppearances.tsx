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
      </div>
    </section>
  );
}
