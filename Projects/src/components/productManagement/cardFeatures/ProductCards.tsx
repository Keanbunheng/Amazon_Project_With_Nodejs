import { request } from '@/Utils/request';
import { ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';

export interface ProductSpec {
  label: string;
  value: string | number;
}

export interface ProductCardProps {
  product_item_id: number;
  title: string;
  description: string;
  original_price: number;
  price: number;
  qty_in_stock: number;
  product_image: string;
  attributes: ProductSpec[];
  weight_grams: number;
  is_default: boolean;
  category_name: string;
}

interface defineProps {
  productId: number;
  productItemId: number;
}

function ProductCards({ productId, productItemId }: defineProps) {
  // const inStock = stock > 0;
  const [product, setProduct] = useState<ProductCardProps | null>(null);
  const [attr, setAttr] = useState<Array<ProductSpec>>([]);
  useEffect(() => {
    async function fetchProductCard() {
      try {
        const url = productItemId
          ? `products/${productId}/${productItemId}`
          : `products/${productId}`;

        const response = await request(url);
        const payload = response?.data?.data ?? response?.data;

        if (!payload) {
          setProduct(null);
          setAttr([]);
          return;
        }

        setProduct({
          ...payload,
          qty_in_stock: payload.qty_in_stock > 0 ? payload.qty_in_stock : 0,
          price: payload.price,
        });

        const attrsObj =
          payload?.attributes &&
          typeof payload.attributes === 'object' &&
          !Array.isArray(payload.attributes)
            ? (payload.attributes as Record<string, unknown>)
            : {};

        const specs: Array<ProductSpec> = Object.entries(attrsObj).map(
          ([key, val]) => ({
            label: key,
            value: val == null ? '' : String(val),
          }),
        );

        setAttr(specs);
      } catch (err) {
        console.error('Failed to fetch product card:', err);
        setProduct(null);
        setAttr([]);
      }
    }
    if (!productId) return;
    fetchProductCard();
  }, [productId, productItemId]);

  return (
    <article
      className={`group mx-auto flex w-full max-w-[36rem] flex-col overflow-hidden rounded-3xl border border-zinc-800/90 bg-[#16171b] text-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_70px_-15px_rgba(15,23,42,0.5)] `}
    >
      {/* Media showcase */}
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-b from-[#22252d] to-[#16171b] p-6 sm:aspect-[4/3] sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(56,189,248,0.14),transparent_65%)]"
        />

        {/* Top badges */}
        <div className="absolute inset-x-4 top-4 z-20 flex items-center justify-between gap-2 sm:inset-x-5 sm:top-5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md
              ${
                product?.qty_in_stock
                  ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300'
                  : 'border-rose-400/25 bg-rose-500/10 text-rose-300'
              }
              `}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full 
                ${product?.qty_in_stock ? 'bg-emerald-400' : 'bg-rose-400'}
                `}
            />
            {product?.qty_in_stock > 0
              ? `In Stock · ${product?.qty_in_stock}`
              : 'Out of Stock'}
          </span>

          <span className="rounded-full border border-white/15 bg-[#C87272]/95 px-4 py-1 text-base font-bold tracking-tight text-white tabular-nums shadow-lg shadow-black/25 backdrop-blur-md sm:text-lg">
            $ {product?.price}
          </span>
        </div>

        <img
          // alt={product}
          alt="product_item_image"
          className="relative z-10 max-h-[82%] max-w-[70%] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:scale-105"
          decoding="async"
          loading="lazy"
          src={product?.product_image}
        />
      </div>

      {/* Product info & specifications */}
      <div className="border-t border-white/10 bg-gradient-to-b from-[#21232b] via-[#1b1d23] to-[#16171b] px-6 py-6 sm:px-7 sm:py-7">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,1.05fr)_1px_minmax(0,0.95fr)] sm:gap-x-6">
          <section className="flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-400/90">
                {product?.category_name}
              </p>
              <h2 className="mt-1.5 text-xl font-bold leading-snug tracking-tight text-white sm:text-[1.35rem]">
                {product?.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300/85">
                {product?.description}
              </p>
            </div>
          </section>

          <div
            aria-hidden="true"
            className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent sm:h-auto sm:w-px sm:bg-gradient-to-b sm:from-transparent sm:via-cyan-400/35 sm:to-transparent"
          />

          <section>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-400/90">
              Specifications
            </h3>
            <dl className="mt-3 divide-y divide-white/[0.07]">
              {attr.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-3 py-2 text-sm first:pt-0 last:pb-0"
                >
                  <dt className="text-zinc-400">{spec.label}</dt>
                  <dd className="text-right font-medium text-zinc-100">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        {/* Action footer */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <button
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-sky-500/20 transition-all duration-200 hover:bg-sky-400 hover:shadow-sky-400/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 active:scale-[0.99] active:bg-sky-600 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400 disabled:shadow-none"
            disabled={!(product?.qty_in_stock > 0)}
            // onClick={onAddToCart}
            type="button"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            {product?.qty_in_stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCards;
