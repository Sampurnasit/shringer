'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Edit2, Trash2, ShoppingBag, Check } from 'lucide-react';
import { Product, ProductBrand } from '@/types/database';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [brandFilter, setBrandFilter] = useState<'All' | ProductBrand>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [brand, setBrand] = useState<ProductBrand>('Aroma Wonder');
  const [categoryName, setCategoryName] = useState('Botanical Skincare & Elixirs');
  const [shortDesc, setShortDesc] = useState('');
  const [fullDesc, setFullDesc] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [size, setSize] = useState('30 ml Bottle');
  const [priceDisplay, setPriceDisplay] = useState('₹850');
  const [priceNum, setPriceNum] = useState<number | ''>(850);
  const [imageUrl, setImageUrl] = useState('');
  const [isInStock, setIsInStock] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/admin/products');
      const data = await res.json();
      if (data.success) {
        setProducts(data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openAddModal = () => {
    setEditingProduct(null);
    setName('');
    setBrand('Aroma Wonder');
    setCategoryName('Botanical Skincare & Elixirs');
    setShortDesc('');
    setFullDesc('');
    setIngredients('');
    setSize('30 ml Bottle');
    setPriceDisplay('₹850');
    setPriceNum(850);
    setImageUrl('https://images.unsplash.com/photo-1608248597359-281b3dcfbcba?auto=format&fit=crop&q=80&w=800');
    setIsInStock(true);
    setIsFeatured(false);
    setIsModalOpen(true);
  };

  const openEditModal = (prod: Product) => {
    setEditingProduct(prod);
    setName(prod.name);
    setBrand(prod.brand);
    setCategoryName(prod.category_name || '');
    setShortDesc(prod.short_description);
    setFullDesc(prod.full_description);
    setIngredients(prod.ingredients_or_materials || '');
    setSize(prod.size_or_dimensions || '');
    setPriceDisplay(prod.price_display);
    setPriceNum(prod.price ?? '');
    setImageUrl(prod.image_url);
    setIsInStock(prod.is_in_stock);
    setIsFeatured(prod.is_featured);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      const res = await fetch(`/api/admin/products?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        fetchProducts();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      name,
      brand,
      category_name: categoryName,
      short_description: shortDesc,
      full_description: fullDesc || shortDesc,
      ingredients_or_materials: ingredients,
      size_or_dimensions: size,
      price: priceNum === '' ? null : Number(priceNum),
      price_display: priceDisplay,
      image_url: imageUrl,
      is_in_stock: isInStock,
      is_featured: isFeatured,
    };

    try {
      if (editingProduct) {
        await fetch('/api/admin/products', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingProduct.id, ...payload }),
        });
      } else {
        await fetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      setIsModalOpen(false);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredProducts =
    brandFilter === 'All' ? products : products.filter((p) => p.brand === brandFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-pink-burgundy">Product Catalogue Management</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage Aroma Wonder herbal skincare and Upahar handloom collections.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-pink-primary hover:bg-pink-deep text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors shadow-luxury flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Brand Filters */}
      <div className="bg-white p-4 rounded-2xl border border-pink-blush flex items-center gap-2">
        {(['All', 'Aroma Wonder', 'Upahar'] as const).map((b) => (
          <button
            key={b}
            onClick={() => setBrandFilter(b)}
            className={`text-xs px-4 py-2 rounded-full font-semibold transition-colors ${
              brandFilter === b
                ? 'bg-pink-primary text-white shadow-sm'
                : 'bg-pink-blush/30 text-pink-burgundy hover:bg-pink-rose/20 border border-pink-blush/60'
            }`}
          >
            {b}
          </button>
        ))}
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-3xl border border-pink-blush shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-pink-blush/40 text-pink-burgundy font-semibold uppercase tracking-wider text-[11px] border-b border-pink-blush">
              <tr>
                <th className="py-3.5 px-6">Product</th>
                <th className="py-3.5 px-6">Brand</th>
                <th className="py-3.5 px-6">Price</th>
                <th className="py-3.5 px-6">Stock</th>
                <th className="py-3.5 px-6">Specifications</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-blush">
              {filteredProducts.map((prod) => (
                <tr key={prod.id} className="hover:bg-pink-blush/20 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-pink-blush/30 flex-shrink-0">
                        <Image src={prod.image_url} alt={prod.name} fill className="object-cover" />
                      </div>
                      <div>
                        <span className="font-bold text-pink-burgundy block">{prod.name}</span>
                        <span className="text-[11px] text-muted-foreground line-clamp-1 max-w-xs">
                          {prod.short_description}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-6">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        prod.brand === 'Aroma Wonder'
                          ? 'bg-pink-rose/25 text-pink-deep border border-pink-rose/40'
                          : 'bg-pink-blush text-pink-berry border border-pink-rose/40'
                      }`}
                    >
                      {prod.brand}
                    </span>
                  </td>

                  <td className="py-4 px-6 font-bold text-pink-burgundy">{prod.price_display}</td>

                  <td className="py-4 px-6">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        prod.is_in_stock ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {prod.is_in_stock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>

                  <td className="py-4 px-6 text-muted-foreground text-[11px]">
                    {prod.size_or_dimensions || '—'}
                  </td>

                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(prod)}
                        className="p-1.5 text-muted-foreground hover:text-pink-primary rounded-lg hover:bg-pink-blush transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(prod.id)}
                        className="p-1.5 text-red-500 hover:text-red-700 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-pink-burgundy/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-pink-blush animate-fadeIn max-h-[90vh] overflow-y-auto">
            <h3 className="font-serif text-2xl font-bold text-pink-burgundy mb-4">
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Brand Line *
                  </label>
                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value as ProductBrand)}
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  >
                    <option value="Aroma Wonder">Aroma Wonder (Herbal Skincare)</option>
                    <option value="Upahar">Upahar (Handloom & Gift Shop)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Short Description *
                </label>
                <input
                  type="text"
                  required
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Ingredients or Materials
                </label>
                <textarea
                  rows={2}
                  value={ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                  placeholder="e.g. Saffron, Rosehip oil, Wild Turmeric..."
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Display Price Text *
                  </label>
                  <input
                    type="text"
                    required
                    value={priceDisplay}
                    onChange={(e) => setPriceDisplay(e.target.value)}
                    placeholder="e.g. ₹850 (30ml)"
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Numeric Price (₹)
                  </label>
                  <input
                    type="number"
                    value={priceNum}
                    onChange={(e) => setPriceNum(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Size / Dimensions
                  </label>
                  <input
                    type="text"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    placeholder="e.g. 30 ml or 6.3m Saree"
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Product Image URL
                </label>
                <input
                  type="url"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                />
              </div>

              <div className="flex gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-pink-burgundy cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isInStock}
                    onChange={(e) => setIsInStock(e.target.checked)}
                    className="rounded border-pink-blush text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>Available in Stock</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-pink-burgundy cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="rounded border-pink-blush text-pink-primary focus:ring-pink-primary"
                  />
                  <span>Feature on Homepage</span>
                </label>
              </div>

              <div className="pt-6 flex justify-end gap-3 border-t border-pink-blush">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 border border-pink-blush rounded-full text-xs font-semibold hover:bg-pink-blush text-pink-burgundy"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 bg-pink-primary text-white rounded-full text-xs font-semibold hover:bg-pink-deep shadow-luxury"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
