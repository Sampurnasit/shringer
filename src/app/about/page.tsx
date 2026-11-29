import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  Calendar,
  Award,
  Heart,
  ShieldCheck,
  CheckCircle,
  ArrowRight,
  Leaf,
} from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import { getSettings } from '@/lib/data/store';

export const metadata = {
  title: 'Our Heritage & Founder Mrs. Anjali Basak | About Us',
  description:
    'Discover the 38-year journey of New Shringer since 1987. Founded by Mrs. Anjali Basak in Phoolbagan, Kolkata.',
};

export default async function AboutPage() {
  const settings = await getSettings();

  const timelineMilestones = [
    {
      year: '1987',
      title: 'The Founding of New Shringer',
      description:
        'Mrs. Anjali Basak opens New Shringer in Phoolbagan, Kolkata, pioneering a private ladies-only beauty parlour dedicated to genuine hospitality and refined techniques.',
    },
    {
      year: '1995',
      title: 'Launch of Aroma Wonder',
      description:
        'Recognizing the harsh effects of urban pollution and humidity on Kolkata women’s skin, Mrs. Basak introduces Aroma Wonder, a signature line of custom herbal and aromatherapy formulations.',
    },
    {
      year: '2005',
      title: 'Birth of Upahar Boutique',
      description:
        'To celebrate Bengal’s traditional artisans, Upahar is founded inside New Shringer, showcasing authentic handloom sarees, kurtis, and Dokra handicrafts directly from rural craft clusters.',
    },
    {
      year: '2015',
      title: 'Integration of Holistic Wellness',
      description:
        'Expanding beyond external beauty, New Shringer inaugurates guided yoga, breathwork, and the signature "Know Yourself" self-discovery life counselling programme.',
    },
    {
      year: 'Today',
      title: 'Over 38 Years of Continuous Trust',
      description:
        'With modern hydra equipment, state-of-the-art bridal artistry, and digital appointment booking, New Shringer remains Kolkata’s cherished destination for women’s beauty and peace.',
    },
  ];

  return (
    <div className="bg-pink-bg min-h-screen text-pink-dark">
      {/* Editorial Royal Header */}
      <section className="relative py-24 bg-pink-burgundy text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2000"
            alt="New Shringer Heritage Interior"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 text-pink-rose text-xs font-semibold tracking-[0.25em] uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-pink-primary" />
            <span>Since 1987 • Kolkata, India</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
            Our Journey of Grace, Care & Transformation
          </h1>
          <p className="mt-6 text-base sm:text-lg text-white/95 max-w-2xl mx-auto leading-relaxed font-normal">
            For more than three decades, New Shringer has been a sacred haven where women in Kolkata discover that
            true beauty begins with self-kindness, gentle herbal care, and inner calm.
          </p>
        </div>
      </section>

      {/* Founder Story Section */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-luxury border-2 border-pink-rose/50">
              <Image
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000"
                alt="Mrs. Anjali Basak, Founder of New Shringer"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-luxury border-2 border-pink-rose/40 hidden sm:block max-w-[280px]">
              <p className="font-serif text-xl font-bold text-pink-burgundy">Mrs. Anjali Basak</p>
              <p className="text-xs text-pink-deep font-bold uppercase tracking-wider mt-0.5">Founder & Director</p>
              <p className="text-xs text-pink-muted mt-2 font-normal">
                "Beauty is the quiet glow of a woman who feels heard, respected, and at peace with herself."
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-pink-deep text-xs font-bold tracking-[0.25em] uppercase">
              <Sparkles className="w-3.5 h-3.5 text-pink-primary" />
              <span>The Founder's Vision</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-pink-burgundy leading-tight">
              A Pioneer in Holistic Feminine Care in East Kolkata
            </h2>

            <p className="text-sm sm:text-base text-pink-muted leading-relaxed font-normal">
              When Mrs. Anjali Basak opened New Shringer’s doors in 1987 in Phoolbagan, beauty parlours were often
              rushed, transactional spaces. Her vision was fundamentally different: to create an unhurried, gentle
              environment where mothers, daughters, and young brides could receive bespoke attention from trained
              practitioners who cared deeply for their hair, skin, and emotional balance.
            </p>

            <p className="text-sm sm:text-base text-pink-muted leading-relaxed font-normal">
              Believing that chemical-laden commercial products often did more long-term harm than good, she
              meticulously researched herbal and aromatherapy recipes. This passion gave rise to{' '}
              <strong className="text-pink-burgundy font-bold">Aroma Wonder</strong>, a signature line of essential
              botanicals tailored for Eastern Indian skin.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="bg-white p-5 rounded-xl border border-pink-rose/40 shadow-sm">
                <Leaf className="w-5 h-5 text-pink-deep mb-2" />
                <h4 className="font-bold text-xs text-pink-burgundy uppercase tracking-wider">Herbal Integrity</h4>
                <p className="text-xs text-pink-muted mt-1 font-normal">
                  Commitment to genuine botanical extracts, pure rose water, and cold-pressed essential oils.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-pink-rose/40 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-pink-primary mb-2" />
                <h4 className="font-bold text-xs text-pink-burgundy uppercase tracking-wider">Ladies Only Sanctuary</h4>
                <p className="text-xs text-pink-muted mt-1 font-normal">
                  100% private, comfortable and safe space staffed entirely by respectful female professionals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values & Philosophy */}
      <section className="py-20 bg-white border-y border-pink-rose/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Our Core Ethos"
            title="The Pillars of New Shringer"
            description="Our philosophy combines time-tested tradition, modern scientific care, and deep holistic empathy."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-pink-bg p-8 rounded-2xl border border-pink-rose/40 flex flex-col justify-between shadow-sm">
              <div>
                <span className="font-serif text-3xl font-bold text-pink-primary">01</span>
                <h3 className="font-serif text-xl font-bold text-pink-burgundy mt-3 mb-2">
                  Uncompromising Personal Attention
                </h3>
                <p className="text-sm text-pink-muted leading-relaxed font-normal">
                  We never treat clients like numbers in an assembly line. Every consultation begins with careful listening
                  to your skin history, lifestyle habits, and personal preferences.
                </p>
              </div>
            </div>

            <div className="bg-pink-bg p-8 rounded-2xl border border-pink-rose/40 flex flex-col justify-between shadow-sm">
              <div>
                <span className="font-serif text-3xl font-bold text-pink-primary">02</span>
                <h3 className="font-serif text-xl font-bold text-pink-burgundy mt-3 mb-2">
                  Authentic Heritage & Artistry
                </h3>
                <p className="text-sm text-pink-muted leading-relaxed font-normal">
                  From traditional Chandan forehead painting for Bengali brides to supporting rural Bengal handloom weavers
                  through Upahar, we honor local culture with pride.
                </p>
              </div>
            </div>

            <div className="bg-pink-bg p-8 rounded-2xl border border-pink-rose/40 flex flex-col justify-between shadow-sm">
              <div>
                <span className="font-serif text-3xl font-bold text-pink-primary">03</span>
                <h3 className="font-serif text-xl font-bold text-pink-burgundy mt-3 mb-2">
                  Harmonized Inner & Outer Well-Being
                </h3>
                <p className="text-sm text-pink-muted leading-relaxed font-normal">
                  We believe a radiant complexion reflects a calm nervous system. Our yoga, meditation, and "Know Yourself"
                  programmes nurture your spiritual equilibrium.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-20 md:py-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Milestones"
          title="38+ Years of Evolution"
          description="A timeline of our heritage, growth, and continuous commitment to women in Kolkata."
        />

        <div className="relative border-l-2 border-pink-primary ml-4 sm:ml-32 pl-6 sm:pl-10 space-y-12">
          {timelineMilestones.map((milestone, idx) => (
            <div key={idx} className="relative group">
              {/* Year Marker on Left */}
              <div className="absolute -left-[35px] sm:-left-[152px] top-0 flex items-center">
                <span className="hidden sm:inline-block font-serif text-xl font-bold text-pink-burgundy w-20 text-right pr-4">
                  {milestone.year}
                </span>
                <div className="w-4 h-4 rounded-full bg-pink-primary border-4 border-white shadow-md group-hover:scale-125 transition-transform" />
              </div>

              <div className="bg-white p-6 rounded-2xl border border-pink-rose/40 shadow-sm hover:shadow-luxury-hover hover:border-pink-primary transition-all">
                <span className="inline-block sm:hidden font-serif text-lg font-bold text-pink-primary mb-1">
                  {milestone.year}
                </span>
                <h4 className="font-serif text-xl font-bold text-pink-burgundy mb-2">{milestone.title}</h4>
                <p className="text-sm text-pink-muted leading-relaxed font-normal">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-pink-burgundy text-white text-center relative overflow-hidden shadow-luxury border-2 border-pink-rose/40">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Experience the New Shringer Legacy
            </h3>
            <p className="text-sm text-white/90 leading-relaxed font-normal">
              Whether you are preparing for your wedding day or simply seeking an hour of peaceful self-care, our doors are open 7 days a week.
            </p>
            <div className="pt-2 flex justify-center gap-4">
              <Link
                href="/book"
                className="bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white font-bold px-8 py-3.5 rounded-full text-sm shadow-pink-glow transition-colors"
              >
                Book Your Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
