import Navbar from '@/sections/Navbar';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import VisionMission from '@/sections/VisionMission';
import Qualifications from '@/sections/Qualifications';
import Positions from '@/sections/Positions';
import Memberships from '@/sections/Memberships';
import Expertise from '@/sections/Expertise';
import Works from '@/sections/Works';
import Research from '@/sections/Research';
import YK7 from '@/sections/YK7';
import Lectures from '@/sections/Lectures';
import MediaAppearances from '@/sections/MediaAppearances';
import Seminars from '@/sections/Seminars';
import Programs from '@/sections/Programs';
import Publications from '@/sections/Publications';
import Articles from '@/sections/Articles';
import QadayaArticles from '@/sections/QadayaArticles';
import MagazineArchive from '@/sections/MagazineArchive';
import CreativeGallery from '@/sections/CreativeGallery';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <section id="diplomacy-international-relations" dir="rtl" className="mx-auto max-w-6xl px-4 py-12 md:px-8">
          <div className="rounded-2xl border border-border bg-card p-6 md:p-10">
            <p className="mb-3 text-sm font-semibold text-primary">مسارات الخبرة والاهتمام البحثي</p>
            <h2 className="mb-4 text-2xl font-bold leading-relaxed md:text-3xl">الدبلوماسية والعلاقات الدولية</h2>
            <p className="mb-5 text-lg font-semibold leading-relaxed">من تكامل المعرفة إلى بناء الشراكات واستشراف الأزمات</p>
            <p className="mb-5 leading-loose text-muted-foreground">يمثل هذا المجال أحد امتدادات المسيرة الفكرية والمهنية للدكتور ياسر سيد عبد السلام قطب، التي تجمع بين الدراسات البينية والتحليل الاستراتيجي والقانون والإدارة والحوكمة والسلوك الإنساني. ويشمل اهتمامه البحثي فهم التحولات الدولية والإقليمية، وأدوار المنظمات الدولية، وآليات التعاون المؤسسي وبناء الشراكات وإدارة النزاعات.</p>
            <ul className="list-disc space-y-3 pr-6 leading-loose text-muted-foreground">
              <li>البحث والكتابة في العلاقات الدولية والدبلوماسية، وتحليل الأوضاع الإقليمية ضمن سلسلة «تأملات استراتيجية».</li>
              <li>التحكيم الدولي وتسوية المنازعات، والاهتمام بالدبلوماسية الوقائية والحوار المؤسسي.</li>
              <li>المشاركة في البرامج والفعاليات العلمية والدبلوماسية، والعمل التطوعي والاستشاري في المؤسسات والهيئات العلمية والمهنية.</li>
              <li>توظيف خبرات الإدارة وتطوير الأعمال وبناء الشراكات في إطار التكامل المعرفي ضمن منصة الرصد الاستراتيجي YK7.</li>
            </ul>
          </div>
        </section>
        <VisionMission />
        <Qualifications />
        <Positions />
        <Memberships />
        <article id="iaosc-news" className="mx-auto max-w-6xl px-4 py-12 md:px-8">
          <a href="/news/iaosc/" className="group flex flex-col items-center gap-7 rounded-2xl border border-border bg-card p-6 sm:flex-row">
            <img src="/news/iaosc/poster.webp" alt="د. ياسر سيد عبد السلام قطب، عضو ومراجع علمي بالمنظمة الدولية العربية للعلوم (IAOSC)" loading="lazy" width="1122" height="1402" className="w-52 shrink-0 rounded-xl" />
            <div>
              <p className="text-sm text-primary">أخبار أكاديمية · 18 ديسمبر 2026</p>
              <h2 className="my-4 text-2xl font-bold leading-relaxed md:text-3xl">انضمام د. ياسر قطب إلى المنظمة الدولية العربية للعلوم مراجعًا علميًا معتمدًا</h2>
              <p className="leading-loose text-muted-foreground">في 15 ديسمبر 2026، اختارت المنظمة الدولية العربية للعلوم (IAOSC) د. ياسر قطب للانضمام إلى فريق المراجعين العلميين المعتمدين.</p>
              <span className="mt-4 inline-block font-bold text-primary group-hover:underline">قراءة الخبر وكلمة الشكر ←</span>
            </div>
          </a>
        </article>
        <Expertise />
        <Works />
        <Research />
        <YK7 />
        <Lectures />
        <MediaAppearances />
        <Seminars />
        <Programs />
        <Articles />
        <QadayaArticles />
        <MagazineArchive />
        <CreativeGallery />
        <Publications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
