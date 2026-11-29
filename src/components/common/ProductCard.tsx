import React from 'react';
import Image from 'next/image';
import { MessageCircle, Check } from 'lucide-react';
import { Product } from '@/types/database';
import { getWhatsAppUrl } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  whatsappNumber: string;
}

export default function ProductCard({ product, whatsappNumber }: ProductCardProps) {
  const inquiryMsg =
    product.whatsapp_inquiry_message ||
    `Hello New Shringer, I would like to inquire about purchasing ${product.name}.`;

  const whatsappUrl = getWhatsAppUrl(whatsappNumber, inquiryMsg);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-pink-rose/50 shadow-md hover:shadow-luxury-hover hover:border-pink-primary transition-all duration-300 flex flex-col h-full">
      {/* Product Image */}
      <div className="relative h-64 w-full overflow-hidden bg-pink-blush/60">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span
            className={`text-xs px-2.5 py-1 rounded-full font-bold shadow-sm ${
              product.brand === 'Aroma Wonder'
                ? 'bg-pink-deep text-white'
                : 'bg-pink-burgundy text-white'
            }`}
          >
            {product.brand}
          </span>
          {product.category_name && (
            <span className="bg-pink-burgundy text-white text-xs px-2.5 py-1 rounded-full font-semibold shadow-sm">
              {product.category_name}
            </span>
          )}
        </div>

        <div className="absolute bottom-3 right-3 bg-white text-pink-burgundy text-xs font-bold px-3 py-1.5 rounded-full shadow-md border border-pink-rose/40">
          {product.price_display}
        </div>
      </div>

      {/* Product Details */}
      <div className="p-6 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="font-serif text-xl font-bold text-pink-burgundy group-hover:text-pink-primary transition-colors line-clamp-1 mb-2">
            {product.name}
          </h3>

          <p className="text-xs sm:text-sm text-pink-muted line-clamp-2 leading-relaxed mb-4 font-normal">
            {product.short_description}
          </p>

          {product.size_or_dimensions && (
            <p className="text-xs text-pink-dark mb-3 font-semibold">
              Specification: <span className="font-normal text-pink-muted">{product.size_or_dimensions}</span>
            </p>
          )}

          {product.ingredients_or_materials && (
            <p className="text-xs text-pink-muted line-clamp-2 italic bg-pink-blush/60 p-2.5 rounded-lg border border-pink-rose/40 mb-4">
              {product.brand === 'Aroma Wonder' ? 'Key Ingredients: ' : 'Craft Details: '}
              {product.ingredients_or_materials}
            </p>
          )}
        </div>

        <div className="pt-4 border-t border-pink-rose/30 flex items-center justify-between gap-3">
          <span className="text-xs font-bold text-pink-deep flex items-center gap-1">
            <Check className="w-3.5 h-3.5 text-pink-primary" />
            Verified Authentic
          </span>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold py-2 px-4 rounded-full transition-colors shadow-sm"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
