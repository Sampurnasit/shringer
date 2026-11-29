import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Calendar, Search } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import ServiceCard from '@/components/common/ServiceCard';
import { getCategories, getServices } from '@/lib/data/store';

export const metadata = {
  title: 'All Salon & Wellness Services | Hair, Skin, Bridal, Nails & Spa',
  description:
    'Comprehensive catalogue of ladies beauty salon services in Phoolbagan, Kolkata. Hydra facials, hair spas, precision haircuts, bridal makeovers, and yoga.',
};

interface ServicesPageProps {
  searchParams?: {
    category?: string;
  };
}

export default async function ServicesPage({ searchParams }: ServicesPageProps) {
  const selectedCategorySlug = searchParams?.category;
  const categories = await getCategories();
  const allServices = await getServices();

  const activeCategory = selectedCategorySlug
    ? categories.find((c) => c.slug === selectedCategorySlug)
    : null;

  const filteredServices = activeCategory
    ? allServices.filter((s) => s.category_id === activeCategory.id)
    : allServices;

  return (
    <div className="bg-pink-bg min-h-screen text-pink-dark">
      {/* Royal Header Banner */}
      <section className="py-20 bg-pink-burgundy text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 text-pink-rose text-xs font-semibold tracking-[0.25em] uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-pink-primary" />
            <span>Curated Ladies Services</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Our Treatment & Wellness Catalogue
          </h1>
          <p className="mt-4 text-sm sm:text-base text-pink-blush/90 max-w-2xl mx-auto leading-relaxed">
            Every service at New Shringer is carried out using authentic herbal formulations and modern clinical standards
            in a peaceful, private environment.
          </p>
        </div>
      </section>

      {/* Category Filter Navigation */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-pink-rose/40 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <Link
              href="/services"
              className={`text-xs sm:text-sm font-bold px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                !selectedCategorySlug
                  ? 'bg-pink-primary text-pink-dark shadow-pink-glow border border-pink-rose/50'
                  : 'bg-pink-blush text-pink-dark hover:bg-pink-rose/30 border border-pink-rose/40'
              }`}
            >
              All Services ({allServices.length})
            </Link>

            {categories.map((cat) => {
              const isSelected = selectedCategorySlug === cat.slug;
              const count = allServices.filter((s) => s.category_id === cat.id).length;
              return (
                <Link
                  key={cat.id}
                  href={`/services?category=${cat.slug}`}
                  className={`text-xs sm:text-sm font-bold px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-pink-primary text-pink-dark shadow-pink-glow border border-pink-rose/50'
                      : 'bg-pink-blush text-pink-dark hover:bg-pink-rose/30 border border-pink-rose/40'
                  }`}
                >
                  {cat.name} ({count})
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {activeCategory && (
          <div className="mb-10 p-6 bg-white rounded-2xl border border-pink-rose/40 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-pink-burgundy">{activeCategory.name}</h2>
              <p className="text-xs sm:text-sm text-pink-muted mt-1">{activeCategory.description}</p>
            </div>
            <Link
              href="/services"
              className="text-xs font-semibold text-pink-primary hover:text-pink-deep transition-colors"
            >
              ← View All Categories
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-pink-rose/40 shadow-sm p-8">
            <p className="text-lg font-serif font-bold text-pink-burgundy">No services found in this category.</p>
            <p className="text-xs text-pink-muted mt-2">
              Please choose another category or view all available services.
            </p>
            <Link
              href="/services"
              className="mt-6 inline-block bg-pink-primary hover:bg-pink-deep text-white text-xs font-semibold px-6 py-2.5 rounded-full shadow-pink-glow"
            >
              Browse All Services
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
