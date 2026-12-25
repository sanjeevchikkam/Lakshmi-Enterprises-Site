
import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Check,
  Tag,
  Package,
  Building2,
  Layers,
} from 'lucide-react';

import { Product, Color } from '../types';
import { urlFor } from '../sanity/client';
import { useCart } from '../store/CartContext';

interface ProductDisplayProps {
  product: Product;
  onBack: () => void;
}

export const ProductDisplay: React.FC<ProductDisplayProps> = ({
  product,
  onBack,
}) => {
  const { addToCart, cart, updateQuantity } = useCart();

  const colors = product.colors || [];

  const [selectedColor, setSelectedColor] = useState<Color | null>(
    colors[0] || null
  );

  const [quantity, setQuantity] = useState(1);

  const matchedCartItem = cart.find(
    (item) =>
      item.product._id === product._id &&
      (
        item.selectedColor?._id === selectedColor?._id ||
        (!item.selectedColor && !selectedColor)
      )
  );

  const cartQty = matchedCartItem?.quantity || 0;

  const hasDiscount =
    product.discount !== undefined &&
    product.discount !== null &&
    Number(product.discount) > 0;

  const sellingPrice = product.price || product.mrp || 0;

  const imageUrl = product.image
    ? urlFor(product.image)
    : '';

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedColor || undefined);
    }
    setQuantity(1);
  };

  const handleQuantityUpdate = (newQty: number) => {
    if (newQty >= 0) {
      updateQuantity(product._id, newQty, selectedColor?._id);
    }
  };

  return (
    <section className="bg-white min-h-[70vh] py-8 md:py-14">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Back Navigation */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gold-600 transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </button>

        {/* Product Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">

          {/* Product Image */}
          <div className="relative">
            <div className="relative aspect-square bg-cream-50 rounded-2xl overflow-hidden border border-gray-100 flex items-center justify-center p-8">

              {imageUrl && (
                <motion.img
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  src={imageUrl}
                  alt={product.name}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              )}

              {hasDiscount && (
                <span className="absolute top-5 left-5 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow">
                  {product.discount}% OFF
                </span>
              )}
            </div>

            {product.company?.name && (
              <p className="text-center text-xs uppercase tracking-widest text-gray-400 font-semibold mt-4">
                {product.company.name}
              </p>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            {/* Category */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="bg-gold-50 text-gold-800 px-3 py-1.5 rounded-full text-xs font-bold uppercase">
                {product.category?.name || 'Home Essentials'}
              </span>

              {product.size && (
                <span className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full text-xs font-semibold">
                  {product.size}
                </span>
              )}
            </div>

            {/* Name */}
            <h1 className="font-serif text-3xl md:text-4xl font-extrabold text-cream-900 leading-tight">
              {product.name}
            </h1>

            {/* Product ID */}
            <p className="text-xs text-gray-400 mt-3 tracking-wider">
              PRODUCT ID: {product.productId}
            </p>

            {/* Description */}
            <div className="mt-6">
              <h3 className="text-sm font-bold text-gray-800 mb-2">
                Product Description
              </h3>

              <p className="text-sm text-gray-500 leading-7 whitespace-pre-line">
                {product.description ||
                  'Contact us for more information about this product.'}
              </p>
            </div>

            {/* Price */}
            <div className="mt-7 py-5 border-y border-gray-100">
              <div className="flex items-baseline gap-3 flex-wrap">

                <span className="text-3xl font-extrabold text-cream-900">
                  ₹{sellingPrice.toLocaleString('en-IN')}
                </span>

                {hasDiscount && product.mrp && (
                  <span className="text-lg text-gray-400 line-through">
                    ₹{product.mrp.toLocaleString('en-IN')}
                  </span>
                )}

                {hasDiscount && (
                  <span className="text-sm font-bold text-emerald-600">
                    Save {product.discount}%
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-400 mt-2">
                Price as listed in our catalogue.
              </p>
            </div>

            {/* Colors */}
            {colors.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-bold text-gray-800">
                    Available Colors
                  </span>

                  {selectedColor && (
                    <span className="text-xs text-gray-400">
                      — {selectedColor.name}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  {colors.map((color) => {
                    const active =
                      selectedColor?._id === color._id;

                    return (
                      <button
                        key={color._id}
                        onClick={() => setSelectedColor(color)}
                        title={color.name}
                        aria-label={`Select ${color.name}`}
                        className={`w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center transition ${
                          active
                            ? 'ring-2 ring-gold-500 ring-offset-2'
                            : 'hover:scale-110'
                        }`}
                        style={{ backgroundColor: color.colorCode }}
                      >
                        {active && (
                          <Check className="w-4 h-4 text-white drop-shadow" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-7">
              <p className="text-sm font-bold text-gray-800 mb-3">
                Quantity
              </p>

              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() =>
                      setQuantity((prev) => Math.max(1, prev - 1))
                    }
                    className="p-3 hover:bg-gray-50"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <span className="w-12 text-center text-sm font-bold">
                    {quantity}
                  </span>

                  <button
                    onClick={() =>
                      setQuantity((prev) => prev + 1)
                    }
                    className="p-3 hover:bg-gray-50"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-7">
              {cartQty > 0 ? (
                <div className="flex items-center justify-between bg-cream-50 border border-cream-200 rounded-xl p-2">
                  <span className="text-sm font-bold text-cream-900 pl-3">
                    Already in cart
                  </span>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={() =>
                        handleQuantityUpdate(cartQty - 1)
                      }
                      className="bg-white p-2 rounded-lg border border-gray-200"
                    >
                      <Minus className="w-4 h-4" />
                    </button>

                    <span className="font-bold text-sm">
                      {cartQty}
                    </span>

                    <button
                      onClick={() =>
                        handleQuantityUpdate(cartQty + 1)
                      }
                      className="bg-white p-2 rounded-lg border border-gray-200"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleAddToCart}
                  className="w-full flex items-center justify-center gap-3 bg-cream-900 hover:bg-gold-500 hover:text-cream-950 text-white rounded-xl py-4 font-bold text-sm transition-all active:scale-[0.98]"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Add {quantity} to Cart
                </button>
              )}
            </div>

            {/* Additional Product Information */}
            <div className="mt-8 grid grid-cols-2 gap-3">

              <div className="bg-gray-50 rounded-xl p-4">
                <Building2 className="w-5 h-5 text-gold-600 mb-2" />
                <p className="text-[10px] text-gray-400 uppercase font-bold">
                  Brand
                </p>
                <p className="text-sm font-bold text-gray-800 mt-1">
                  {product.company?.name || 'N/A'}
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <Layers className="w-5 h-5 text-gold-600 mb-2" />
                <p className="text-[10px] text-gray-400 uppercase font-bold">
                  Category
                </p>
                <p className="text-sm font-bold text-gray-800 mt-1">
                  {product.category?.name || 'N/A'}
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <Package className="w-5 h-5 text-gold-600 mb-2" />
                <p className="text-[10px] text-gray-400 uppercase font-bold">
                  Product Code
                </p>
                <p className="text-sm font-bold text-gray-800 mt-1">
                  {product.productId}
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <Tag className="w-5 h-5 text-gold-600 mb-2" />
                <p className="text-[10px] text-gray-400 uppercase font-bold">
                  Size
                </p>
                <p className="text-sm font-bold text-gray-800 mt-1">
                  {product.size || 'Standard'}
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDisplay;
